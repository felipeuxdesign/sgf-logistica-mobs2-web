// Importar KML (P-06, R5): o arquivo é lido de verdade, com o DOMParser do navegador. Um polígono só entra no lugar do
// desenho; sem polígono, ou com mais de um, a importação recusa e diz o que falta (D · 14). Nada sai do navegador.
import { P } from '../../mapa/geometria.js';

export const RECUSA = {
  sem: 'Este arquivo não tem polígono.',
  varios: 'Este arquivo tem mais de um polígono. Deixe só um e importe de novo.',
};

// os elementos pelo nome local, com ou sem o namespace do KML
const pelaTag = (no, nome) => [...no.getElementsByTagNameNS('*', nome)];

// devolve { pontos: [[lat, lng], ...] } (sem o ponto repetido que fecha o anel) ou { recusa: 'sem' | 'varios' }
export function lerKml(texto) {
  let doc;
  try { doc = new DOMParser().parseFromString(texto, 'application/xml'); } catch { return { recusa: 'sem' }; }
  if (!doc || pelaTag(doc, 'parsererror').length) return { recusa: 'sem' };
  const poligonos = pelaTag(doc, 'Polygon');
  if (!poligonos.length) return { recusa: 'sem' };
  if (poligonos.length > 1) return { recusa: 'varios' };
  const anel = pelaTag(poligonos[0], 'outerBoundaryIs')[0] || poligonos[0];
  const coords = pelaTag(anel, 'coordinates')[0];
  if (!coords) return { recusa: 'sem' };
  const pontos = coords.textContent.trim().split(/\s+/).map((t) => t.split(',').map(Number))
    .filter((c) => c.length >= 2 && Number.isFinite(c[0]) && Number.isFinite(c[1]))
    .map(([lng, lat]) => [lat, lng]);
  if (pontos.length > 1) {
    const [a, b] = [pontos[0], pontos[pontos.length - 1]];
    if (Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9) pontos.pop();
  }
  if (pontos.length < 3) return { recusa: 'sem' };
  return { pontos };
}
export const naBase = (pontos) => pontos.map(([la, ln]) => P(la, ln));

export function lerArquivo(arquivo) {
  return new Promise((ok) => {
    const r = new FileReader();
    r.onload = () => ok(lerKml(String(r.result || '')));
    r.onerror = () => ok({ recusa: 'sem' });
    r.readAsText(arquivo);
  });
}
