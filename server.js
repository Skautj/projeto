// server.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);

const CACHE_FILE = path.join(DATA_DIR, 'cache_ruas.json');
const OVERPASS_QUERY = `[out:json][timeout:25];
area["name"="Tijucal"]["boundary"="administrative"]->.a;
way(area.a)["highway"];
out geom;`;

// Endpoint para retornar ruas (usa cache se existir)
app.get('/ruas', async (req, res) => {
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const raw = fs.readFileSync(CACHE_FILE, 'utf-8');
      return res.json(JSON.parse(raw));
    }
    const url = 'https://overpass-api.de/api/interpreter';
    const response = await fetch(url, {
      method: 'POST',
      body: OVERPASS_QUERY,
      headers: { 'Content-Type': 'text/plain' }
    });
    if (!response.ok) throw new Error('Falha ao buscar Overpass');
    const data = await response.json();
    fs.writeFileSync(CACHE_FILE, JSON.stringify(data, null, 2));
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Não foi possível obter as ruas' });
  }
});

// Rotas de progresso por usuario
app.get('/progresso/:user', (req, res) => {
  const user = sanitize(req.params.user || 'anon');
  const file = path.join(DATA_DIR, `progresso_${user}.json`);
  if (fs.existsSync(file)) return res.json(JSON.parse(fs.readFileSync(file)));
  res.json({});
});

app.post('/progresso/:user', (req, res) => {
  const user = sanitize(req.params.user || 'anon');
  const file = path.join(DATA_DIR, `progresso_${user}.json`);
  fs.writeFileSync(file, JSON.stringify(req.body, null, 2));
  res.json({ status: 'ok' });
});

// Exporta progresso como arquivo para download
app.get('/export/:user', (req, res) => {
  const user = sanitize(req.params.user || 'anon');
  const file = path.join(DATA_DIR, `progresso_${user}.json`);
  if (!fs.existsSync(file)) return res.status(404).json({ error: 'Nada salvo para este usuário' });
  res.download(file, `progresso_${user}.json`);
});

function sanitize(name) {
  return name.replace(/[^a-z0-9_\-]/gi, '_').toLowerCase();
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
