# Mapa Tijucal — Ruas Interativas

## Como rodar localmente (VS Code)

1. Clone ou copie os arquivos para uma pasta.
2. Abra a pasta no VS Code.
3. No terminal do VS Code rode:

```
npm install
npm start
```

4. Abra no navegador `http://localhost:3000`.

> O servidor vai criar uma pasta `data/` onde fica o cache das ruas e os arquivos de progresso (por usuário).

## Como publicar no GitHub

1. Crie um repositório novo no GitHub (por ex. `mapa-tijucal`).
2. No terminal local:

```
git init
git add .
git commit -m "Projeto Mapa Tijucal - versão melhorada"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git push -u origin main
```

3. No GitHub, marque a pasta `data/` no `.gitignore` (já incluso) para não enviar arquivos de cache/progresso.

## Observações e próximos passos
- O servidor faz cache do Overpass na primeira requisição (`/ruas`) e salva em `data/cache_ruas.json`.
- Se quiser atualizar o cache, remova `data/cache_ruas.json` e recarregue.
- Futuras melhorias: autenticação real, migração para banco (SQLite/MongoDB), UI com mapa de rotas planejadas.
