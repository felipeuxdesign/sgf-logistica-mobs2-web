// O player do mapa (o Replay e a Gestão de viagens usam o mesmo; direção do Felipe, 30/11).
// O player do Replay (P-10, R5): toca de verdade o trajeto do mock, na velocidade escolhida. O relógio do player é o
// tempo desde o começo do período de cada ativo (ativos de períodos diferentes rodam lado a lado, R2). Em 1× o replay
// anda 2 minutos por segundo; 2×, 5× e 10× multiplicam. No fim do período mais longo o player pausa. Com reduzir
// movimento (ou o Movimento desligado no palco), o veículo vai de ponto em ponto: o relógio anda em degraus de 1 minuto.
// O que o veículo faz onde o rastro acaba (para no último posicionamento) é da conta do item, não daqui.
import { useCallback, useEffect, useRef, useState } from 'react';
import { tempoDoToken } from '../ds/presenca.js';

export const VELOCIDADES = [1, 2, 5, 10];
const MIN_POR_SEGUNDO = 2; // 1× anda 2 minutos por segundo (decisão de 29/11: em 1 por segundo, 5 h de período levavam 5 min)

export function usePlayer({ duracao, inicial }) {
  const [estado, setEstado] = useState(inicial?.estado || 'parado'); // parado · tocando · pausado
  const [t, setT] = useState(inicial?.t || 0); // minutos desde o começo do período
  const [velocidade, setVelocidade] = useState(inicial?.velocidade || 1);
  const acum = useRef(t); // o relógio de verdade; o t da tela pode andar em degraus
  const durRef = useRef(duracao); durRef.current = duracao;
  const velRef = useRef(velocidade); velRef.current = velocidade;

  useEffect(() => {
    if (estado !== 'tocando') return undefined;
    let raf = 0;
    let ultimo = performance.now();
    const passo = (agora) => {
      const dt = (agora - ultimo) / 1000; ultimo = agora;
      acum.current = Math.min(durRef.current, acum.current + dt * MIN_POR_SEGUNDO * velRef.current);
      const degraus = tempoDoToken('--dur-marker') === 0;
      setT(degraus ? Math.floor(acum.current) : acum.current);
      if (acum.current >= durRef.current) { setT(durRef.current); setEstado('pausado'); return; }
      raf = requestAnimationFrame(passo);
    };
    raf = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(raf);
  }, [estado]);

  const tocar = useCallback(() => {
    if (acum.current >= durRef.current - 1e-6) { acum.current = 0; setT(0); } // no fim, tocar recomeça
    setEstado('tocando');
  }, []);
  const pausar = useCallback(() => setEstado((e) => (e === 'tocando' ? 'pausado' : e)), []);
  const parar = useCallback(() => { acum.current = 0; setT(0); setEstado('parado'); }, []);
  // pular (posicionamento anterior e próximo): leva na hora, sem deslizar; o estado do player continua
  const vaiPara = useCallback((novo) => {
    const v = Math.max(0, Math.min(durRef.current, novo));
    acum.current = v; setT(v);
  }, []);
  const reinicia = useCallback((e = 'parado', novoT = 0) => { acum.current = novoT; setT(novoT); setEstado(e); }, []);

  return { estado, t, velocidade, setVelocidade, tocar, pausar, parar, vaiPara, reinicia };
}
