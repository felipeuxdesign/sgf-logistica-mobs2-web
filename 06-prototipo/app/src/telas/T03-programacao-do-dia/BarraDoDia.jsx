// A barra do dia (folha 14), o elemento-assinatura da T03: o dia, o que falta ou que está pronto, e a ação na ponta direita,
// numa linha só, entre a barra de filtros e a tabela. Três estados: com pendência, em âmbar, com o Ver pendências e o
// Publicar o dia bloqueado, com a dica do que falta (T03-01, P7); pronto, com o Publicar o dia (T03-02); e publicado, com
// quem publicou, quando, quantas escalas foram pros aparelhos e o Ver no Log (T03-00). Troca no lugar, sem movimento
// (movimento.md · Aviso no lugar). No celular vira um bloco em cima da lista, com o link à direita, e o Publicar o dia fica
// no computador (C-27). A barra conta o dia inteiro da UC, qualquer UO ou busca (09-interacao/decisoes.md, 28/11).
import { CircleAlert, CircleCheck } from 'lucide-react';
import Icone from '../../ds/Icone.jsx';
import { useDica } from '../../ds/Dica.jsx';
import { dataCurta, conta } from '../../dados/formatos.js';
import { textoDasPendencias, dicaDoPublicar, textoPronto, textoPublicado } from './dados.js';

const ESTILO_CELULAR = { flexWrap: 'wrap', rowGap: 2, alignItems: 'center', padding: '10px var(--space-3) var(--space-3) 14px' };

function PublicarBloqueado({ total }) {
  const dica = useDica(dicaDoPublicar(total));
  return (
    <span className="tip">
      <button type="button" className="bt p ds" aria-disabled="true" data-t03-dica={dicaDoPublicar(total)} {...dica}>Publicar o dia</button>
    </span>
  );
}

export default function BarraDoDia({ dia, escalas, pendencias, publicacao, celular, filtrandoPendencias, aoVerPendencias, aoPublicar, hrefLog, aoVerLog }) {
  const n = escalas.length;
  if (!n) return null;
  const dd = dataCurta(dia);
  const link = (rotulo, props) => <a className="lk" style={celular ? { marginRight: 0 } : undefined} {...props}>{rotulo}</a>;
  const botaoLink = (rotulo, props) => <button type="button" className="lk t03-lk" style={celular ? { marginRight: 0 } : undefined} {...props}>{rotulo}</button>;
  const verLog = link('Ver no Log', { href: hrefLog, onClick: (e) => { e.preventDefault(); aoVerLog(); } });
  const verPendencias = botaoLink('Ver pendências', { 'aria-pressed': filtrandoPendencias, onClick: aoVerPendencias });

  if (publicacao) {
    const t = textoPublicado(publicacao, n);
    if (celular) {
      return (
        <div className="ybd pub" role="status" style={ESTILO_CELULAR}>
          <Icone de={CircleCheck} /><b>{`${dd} publicado`}</b><span style={{ flex: 1 }} />{verLog}
          <span className="yt t03-yt-cel">{t}</span>
        </div>
      );
    }
    return (
      <div className="ybd pub" role="status">
        <Icone de={CircleCheck} /><b>{`${dd} publicado`}</b><span className="yt">{`${t}. Mudança depois disso vai direto pro aparelho.`}</span>{verLog}
      </div>
    );
  }
  if (pendencias.total) {
    if (celular) {
      return (
        <div className="ybd wrn" role="status" style={ESTILO_CELULAR}>
          <Icone de={CircleAlert} /><b>{`${dd} ainda não fecha`}</b><span style={{ flex: 1 }} />{verPendencias}
          <span className="yt t03-yt-cel">{textoDasPendencias(pendencias)}</span>
        </div>
      );
    }
    return (
      <div className="ybd wrn" role="status">
        <Icone de={CircleAlert} /><b>{`${dd} ainda não fecha`}</b>
        <span className="yt">{`${conta(n, 'escala', 'escalas')} · ${textoDasPendencias(pendencias)}`}</span>
        {verPendencias}
        <PublicarBloqueado total={pendencias.total} />
      </div>
    );
  }
  if (celular) {
    return (
      <div className="ybd rdy" role="status" style={ESTILO_CELULAR}>
        <Icone de={CircleCheck} /><b>{`${dd} pronto pra publicar`}</b><span style={{ flex: 1 }} />
        <span className="yt t03-yt-cel">{`${textoPronto(n)} Publicar o dia fica no computador.`}</span>
      </div>
    );
  }
  return (
    <div className="ybd rdy" role="status">
      <Icone de={CircleCheck} /><b>{`${dd} pronto pra publicar`}</b><span className="yt">{textoPronto(n)}</span>
      <button type="button" className="bt p" onClick={aoPublicar}>Publicar o dia</button>
    </div>
  );
}
