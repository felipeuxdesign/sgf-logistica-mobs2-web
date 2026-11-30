// A contagem do mapa, em vidro, em cima à esquerda (folha 11; tela.md): o total, os três estados e a atualização.
// No computador e no tablet, numa linha só, de 38, ao lado de Camadas e do Painel do CD (o arranjo do Replay, C-226).
// Ela não quebra: como o player do Replay, sem lugar pro rótulo, fica só com o valor. Os degraus, nesta ordem: inteira;
// enxuta (ligados, desligados, sem sinal); só os números, com a cor; e, por último, o "atualiza em 30 s" vira "30 s".
// O "atualiza em" é o último a encurtar (direção do Felipe, 30/11, piloto 33). No celular, o total e a atualização em
// cima e os estados embaixo, quebrando onde não cabem. Os números trocam no lugar, sem contar e sem piscar (M7). Sem
// atualização, o aviso entra embaixo dela, da mesma largura, e fica até voltar (R9).
import { forwardRef } from 'react';
import { RefreshCw, CircleAlert } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import { useDica } from '../../../ds/Dica.jsx';
import { NB, conta } from '../../../dados/formatos.js';

// os degraus da contagem, do mais largo ao mais estreito: [rótulo dos estados, atualização]
export const DEGRAUS_DA_CONTAGEM = { longa: ['inteiro', 'inteira'], enxuta: ['curto', 'inteira'], numeros: ['nenhum', 'inteira'], minima: ['nenhum', 'curta'] };

const ESTADOS = [
  ['ligada', 'var(--success)', 'Ignição ligada', () => 'ignição ligada', (n) => (n === 1 ? 'ligado' : 'ligados')],
  ['desligada', 'var(--warning)', 'Ignição desligada', () => 'ignição desligada', (n) => (n === 1 ? 'desligado' : 'desligados')],
  ['sem', 'var(--neutral-dot)', 'Sem comunicação', () => 'sem comunicação', () => 'sem sinal'],
];

// só com o número, a cor diz o estado (a mesma da Legenda); o nome inteiro fica pro leitor de tela e pra dica do mouse
function Estado({ n, cor, nome, rotulo }) {
  const d = useDica(nome);
  return rotulo
    ? <span className="sts"><i style={{ background: cor }} /><b>{n}</b>{`${NB}${rotulo}`}</span>
    : <span className="sts" role="img" aria-label={`${n}${NB}${nome.toLowerCase()}`} {...d}><i style={{ background: cor }} /><b>{n}</b></span>;
}
const Estados = ({ c, rotulo = 'inteiro' }) => (
  <>
    {ESTADOS.map(([k, cor, nome, longo, curto]) => (
      <Estado key={k} n={c[k]} cor={cor} nome={nome} rotulo={rotulo === 'inteiro' ? longo(c[k]) : rotulo === 'curto' ? curto(c[k]) : null} />
    ))}
  </>
);
const Total = ({ c }) => { const [n, ...r] = conta(c.n, 'ativo', 'ativos').split(' '); return <span><b>{n}</b>{` ${r.join(' ')}`}</span>; };

// modo: um dos DEGRAUS_DA_CONTAGEM, ou 'quebrada' (o celular, e onde nem a mínima cabe)
const Contagem = forwardRef(function Contagem({ c, modo, semAtualizacao, ultima, intervalo, largura, medidor = false }, ref) {
  const [rotulo, tempo] = DEGRAUS_DA_CONTAGEM[modo] || ['inteiro', 'inteira'];
  const atualiza = semAtualizacao ? `última às ${ultima}` : (tempo === 'curta' ? `${intervalo}${NB}s` : `atualiza em ${intervalo}${NB}s`);
  const Atualiza = <span className="t05-atualiza"><Icone de={RefreshCw} t={14} />{atualiza}</span>;
  if (modo === 'quebrada') {
    return (
      <div ref={ref} className="gl t05-cont t05-cont-quebrada" data-obstaculo={medidor ? undefined : ''} data-controle-do-mapa="">
        <Total c={c} />
        {Atualiza}
        <span className="t05-quebra" aria-hidden="true" />
        <Estados c={c} />
      </div>
    );
  }
  return (
    <div ref={ref} className={`gl t05-cont${medidor ? ' t05-medidor' : ''}`} data-obstaculo={medidor ? undefined : ''} data-controle-do-mapa=""
      style={largura ? { width: largura, boxSizing: 'border-box' } : undefined}>
      <Total c={c} />
      <span className="t05-sep" aria-hidden="true" />
      <Estados c={c} rotulo={rotulo} />
      <span className="t05-sep" aria-hidden="true" />
      {Atualiza}
    </div>
  );
});
export default Contagem;

// o aviso de sem atualização (T05-07): da largura da contagem, embaixo dela
export function AvisoSemAtualizacao({ minutos, estilo, refAviso }) {
  return (
    <div ref={refAviso} className="bn wrn t05-aviso" role="status" data-obstaculo="" data-controle-do-mapa="" style={estilo}>
      <Icone de={CircleAlert} />
      <span className="bc"><b>{`Sem atualização há ${minutos}${NB}min`}</b><span><span className="t05-frase">Tentando de novo.</span> <span className="t05-frase">As posições podem estar velhas.</span></span></span>
    </div>
  );
}
