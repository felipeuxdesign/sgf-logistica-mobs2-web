// Copia pra 06-prototipo/app/public o que o navegador baixa como arquivo: as amostras de download e importação
// (06-prototipo/amostras) e a logo pro ícone da aba. O mock e a base do mapa entram pelo import (vite.config.js).
import { cpSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const aqui = (p) => fileURLToPath(new URL(p, import.meta.url));
mkdirSync(aqui('../public/amostras'), { recursive: true });
cpSync(aqui('../../amostras'), aqui('../public/amostras'), { recursive: true, filter: (f) => !f.endsWith('README.md') });
if (existsSync(aqui('../../../05-recursos/marca/mobs2-marca-escuro.svg'))) cpSync(aqui('../../../05-recursos/marca/mobs2-marca-escuro.svg'), aqui('../public/favicon.svg'));
console.log('amostras copiadas pra public/amostras');
