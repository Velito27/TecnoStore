const fs = require('fs');
const url = process.env.API_URL || 'http://localhost:4000/api';
fs.writeFileSync('src/app/services/environment.ts', `export const API = ${JSON.stringify(url.replace(/\/$/, ''))};\n`);
