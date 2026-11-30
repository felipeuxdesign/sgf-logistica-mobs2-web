// As Áreas no celular (responsivo.md; folha 17, seções 4 e 5; C-27, C-30): consulta. Cada área vira cartão, agrupado por
// UO; tocar abre o detalhe em tela cheia. Criar e editar ficam no computador: os momentos do assistente e do Editar forma
// guardam o lugar com o quadro do aviso, sem controle.
import { Monitor } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import { rotuloDaLinha, textoForma, textoAtivos, textoHoje, rotuloDoGrupo } from '../dados.js';
import { EtiquetaDoUso, Situacao, emGrupos } from './ListaDasAreas.jsx';

export function CartoesDasAreas({ linhas, agrupar, aoAbrir }) {
  return emGrupos(linhas, agrupar).map((g) => (
    <div key={g.uo || 'todas'} className="t01-grupo-cel" style={{ display: 'contents' }}>
      {g.uo ? <span className="mgh">{rotuloDoGrupo(g.uo, g.itens.length)}</span> : null}
      {g.itens.map((a) => (
        <div key={a.codigo} className="mcd t01-cartao" role="button" tabIndex={0} aria-label={`${rotuloDaLinha(a)}: abrir o detalhe`}
          onClick={() => aoAbrir(a)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); aoAbrir(a); } }}>
          <div className="mch"><span className="mct"><span><b>{rotuloDaLinha(a)}</b></span><small>{textoForma(a)}</small></span></div>
          <div className="mst"><Situacao a={a} /><small>{textoHoje(a)}</small></div>
          <dl className="kvl"><dt>Uso</dt><dd><EtiquetaDoUso uso={a.uso} /></dd><dt>Ativos e lotes</dt><dd>{textoAtivos(a)}</dd></dl>
        </div>
      ))}
    </div>
  ));
}

const AVISOS = {
  'T01-02': ['Nova área · desenhar', 'Criar área fica no computador. No celular, Áreas é consulta.'],
  'T01-03': ['Nova área · ativos e regras', 'Criar área fica no computador.'],
  'T01-04': ['Nova área · envio de alertas', 'Criar área fica no computador.'],
  'T01-05': ['Nova área · revisão', 'Criar área fica no computador.'],
  'T01-06': ['Editar a forma', 'Arrastar os cantos da área fica no computador.'],
};

// o quadro do aviso: guarda o lugar do momento do computador (folha 17, seção 4); não tem controle
export function AvisoDoComputador({ qual }) {
  const [titulo, texto] = AVISOS[qual] || AVISOS['T01-02'];
  return (
    <div className="t01-aviso-cel" role="status" aria-label={`${titulo}: só no computador`}>
      <div className="t01-aviso-cel-caixa">
        <Icone de={Monitor} tamanho={24} style={{ color: 'var(--muted-foreground)' }} />
        <b>{titulo}</b>
        <span className="hl">{texto}</span>
      </div>
    </div>
  );
}
