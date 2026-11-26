# StockPro — React + NestJS (sem autenticação)
Versão local sem tela de login, JWT, tokens ou rotas protegidas.

## Requisitos
- Node.js 20 ou superior
- npm

## Backend
```bash
cd backend
npm install
npm run start:dev
```
API: http://localhost:3001/api  
Teste: http://localhost:3001/api/health

## Frontend
Em outro terminal:
```bash
cd frontend
npm install
npm run dev
```
Abra o endereço mostrado pelo Vite (normalmente http://localhost:5173).

## Dados
Os dados ficam em `backend/data/data.json`. Não apague esse arquivo se já tiver cadastros. Faça backup antes de substituir versões antigas.

## Importante
As rotas da API ficam abertas. Use somente localmente; não publique na internet sem autenticação e controles de acesso.
