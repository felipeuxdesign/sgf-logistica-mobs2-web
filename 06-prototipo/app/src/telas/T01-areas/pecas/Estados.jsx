// Os estados da lista das Áreas (folha 09; P6, C-56, C-156): o pedido sem UC (T01-08, R10), o vazio da UC sem área
// (T01-07, R9) e o sem resultado dos recortes (D · 2). A peça é a do ds/Estados.jsx, com o botão de criar como o quadro
// desenha (o primário estreito, com o ícone); no celular o botão é o de 40, e o vazio fica sem o criar (C-27).
import { Plus, ListFilter, SearchX, Map as IconeMapa } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';

const TEXTOS = {
  pedido: { icone: ListFilter, titulo: 'Escolha a unidade de controle', texto: 'As áreas da unidade de controle aparecem no mapa e na lista.', botao: 'Escolher a unidade de controle' },
  vazio: {
    icone: IconeMapa, titulo: 'Nenhuma área cadastrada',
    texto: 'Desenhe a primeira no mapa. Área de operação avisa quando o ativo sai; proibida, quando entra.',
    textoCelular: 'Área de operação avisa quando o ativo sai; proibida, quando entra.', botao: 'Nova área',
  },
  filtro: { icone: SearchX, titulo: 'Nenhuma área neste filtro', texto: 'Limpe os filtros pra ver todas.', botao: 'Limpar filtros' },
};

export function EstadoDaLista({ tipo, celular = false, aoEscolher, aoNova, aoLimpar }) {
  const t = TEXTOS[tipo];
  const tam = celular ? 'mbt' : 'sm';
  let botao = null;
  if (tipo === 'pedido') botao = <button type="button" className={`bt s ${tam}`} onClick={aoEscolher}>{t.botao}</button>;
  if (tipo === 'filtro') botao = <button type="button" className={`bt s ${tam}`} onClick={aoLimpar}>{t.botao}</button>;
  if (tipo === 'vazio' && !celular) botao = <button type="button" className="bt p sm lead nar" onClick={aoNova}><Icone de={Plus} />{t.botao}</button>;
  return (
    <div className="sx" style={{ flex: 1 }} role="status">
      <span className="si"><Icone de={t.icone} /></span>
      <b>{t.titulo}</b>
      <span>{celular && t.textoCelular ? t.textoCelular : t.texto}</span>
      {botao ? <div className="row" style={{ marginTop: 8, gap: 8, justifyContent: 'center' }}>{botao}</div> : null}
    </div>
  );
}
