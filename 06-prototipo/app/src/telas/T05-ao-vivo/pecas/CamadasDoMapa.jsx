// O bloqueado que explica (P7). As Camadas do Ao vivo saíram daqui em 30/11 (piloto 33): o cartão, as chaves, o Mapa |
// Satélite e a folha do celular são a peça comum do mapa (src/mapa/ControlesDoMapa.jsx), a mesma do Replay.
import { useDica, useDicaHost } from '../../../ds/Dica.jsx';

// o bloqueado explica (P7): com mouse, a dica; no toque, um toque abre a dica (09-interacao/controles.md, Retorno)
export function useBloqueio(texto) {
  const d = useDica(texto);
  const host = useDicaHost();
  // no toque, a peça comum já abre a dica do apagado; com o mouse, o clique também mostra (a dica não some no clique)
  return { ...d, onClick: (e) => { if (host && e.nativeEvent?.pointerType !== 'touch') host.mostra(e.currentTarget, texto, true); } };
}
