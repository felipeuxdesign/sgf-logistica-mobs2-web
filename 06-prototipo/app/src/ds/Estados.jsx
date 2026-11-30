// Os estados do conteúdo (folha 09, P6, C-56, C-77): vazio, sem resultado, carregando, erro, sem acesso e o pedido do
// filtro que falta (C-156). Ocupam o lugar e o tamanho do conteúdo que substituem; o cabeçalho da tabela fica.
import { SearchX, Lock, CircleAlert, ListFilter, Calendar, CalendarRange, Building2 } from 'lucide-react';
import Icone from './Icone.jsx';
import { useGlobal } from '../estado/global.jsx';

export function Estado({ icone, titulo, texto, acoes, classe = '', estilo }) {
  const { faixa } = useGlobal();
  const tam = faixa === 'mob' ? 'mbt' : 'sm'; // no celular o botão do estado é o de 40 (folha 17)
  return (
    <div className={`sx ${classe}`.trim()} style={{ flex: 1, ...estilo }} role="status">
      <span className="si"><Icone de={icone || SearchX} /></span>
      <b>{titulo}</b>
      {texto ? <span>{texto}</span> : null}
      {acoes?.length ? (
        <div className="row" style={{ marginTop: 8, gap: 8, justifyContent: 'center' }}>
          {acoes.map((a) => (
            <button key={a.rotulo} type="button" className={`bt ${a.primario ? 'p' : 's'} ${tam}${a.icone ? ' lead' : ''}`} onClick={a.aoClicar}>
              {a.icone ? <Icone de={a.icone} /> : null}{a.rotulo}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

// o pedido do filtro que falta: Escolha a UC (ou a data, ou o período), a linha do que a tela mostra e o botão de escolher
export function Pedido({ falta, texto, aoEscolher }) {
  const t = { uc: ['Escolha a unidade de controle', 'Escolher a unidade de controle', ListFilter], data: ['Escolha a data', 'Escolher a data', Calendar], periodo: ['Escolha o período', 'Escolher o período', CalendarRange] }[falta];
  return <Estado icone={t[2]} titulo={t[0]} texto={texto} acoes={[{ rotulo: t[1], aoClicar: aoEscolher }]} />;
}

export const ICONES_DE_ESTADO = { SearchX, Lock, CircleAlert, ListFilter, Calendar, Building2 };
