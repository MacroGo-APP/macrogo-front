// URL da API em produção (Render). Troque pela URL do seu serviço.
const PROD_URL = 'https://macrogo-api.onrender.com';

// Para testar com o servidor local, coloque true e ajuste o IP
const USE_LOCAL = false;
const SERVER_IP = '192.168.X.X';
const PORT = '8000';

export const API_URL = USE_LOCAL ? `http://${SERVER_IP}:${PORT}` : PROD_URL;
