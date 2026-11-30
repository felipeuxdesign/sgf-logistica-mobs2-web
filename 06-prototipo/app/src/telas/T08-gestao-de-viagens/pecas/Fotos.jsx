// T08-02 · Fotos das entregas (folha 13, Fotos da entrega): o modal lg de 1040 com a foto grande, as setas e o `1 de 6`,
// a fila embaixo (cada foto com a parada e a hora) e, ao lado, o que a foto prova: tipo, parada, pedido, registro,
// posição e motorista, gravados pelo app (R4). As setas e as teclas ← e → passam as fotos e dão a volta (D 28/11); a
// miniatura abre a foto. Baixar foto baixa a foto grande como imagem, direto, sem toast (D 28/11, C-76). No celular, a
// tela cheia, e desliza-se pra passar, seguindo o dedo, sem inércia; a foto troca ao soltar. Sem foto no mock: o vazio
// da folha 13, "chegam com a sincronização do app". A camada fica sempre montada (aberto false quando fechada).
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, ImageOff } from 'lucide-react';
import { Modal } from '../../../ds/Camadas.jsx';
import { Estado } from '../../../ds/Estados.jsx';
import Icone from '../../../ds/Icone.jsx';
import { PessoaSeg } from '../../../dados/blocos.jsx';
import { PESSOAS } from '../../../dados/mock.js';
import { dataCurta, hora as fHora, ativo, MEIA } from '../../../dados/formatos.js';
import { tipoDaFoto, textoDaPosicao, textoDoRegistro } from '../dados.js';
import canhoto from '../fotos/canhoto.svg';
import assinatura from '../fotos/assinatura.svg';
import situacao from '../fotos/situacao.svg';
import fachada from '../fotos/fachada.svg';

const IMAGEM = { canhoto, assinatura, situacao, fachada };
const NOME_DO_TIPO = { canhoto: 'canhoto', assinatura: 'assinatura', situacao: 'situação', fachada: 'fachada' };

function baixaFoto(url, nome) {
  const a = document.createElement('a');
  a.href = url; a.download = nome;
  document.body.appendChild(a); a.click(); a.remove();
}

// abrir: { v, lista: [foto], indice, titulo? } (a lista é a fila da viagem, ou só a fachada da parada)
export default function Fotos({ abrir, aoFechar, celular }) {
  const aberto = !!abrir;
  const [ultimo, setUltimo] = useState(abrir);
  const [indice, setIndice] = useState(() => abrir?.indice ?? 0);
  const [arrasto, setArrasto] = useState(0);
  const toque = useRef(null);
  useEffect(() => { if (abrir) { setUltimo(abrir); setIndice(abrir.indice ?? 0); setArrasto(0); } }, [abrir]);
  const dado = abrir || ultimo;
  const lista = dado?.lista || [];
  const n = lista.length;
  const i = Math.min(Math.max(0, indice), Math.max(0, n - 1));
  const passa = (d) => { if (n > 1) setIndice((x) => (x + d + n) % n); };

  // ← e → passam as fotos com o modal aberto
  useEffect(() => {
    if (!aberto || n < 2) return undefined;
    const t = (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); passa(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); passa(1); }
    };
    document.addEventListener('keydown', t);
    return () => document.removeEventListener('keydown', t);
  }, [aberto, n]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!dado) return <Modal aberto={false} aoFechar={aoFechar} titulo="" tamanho="lg" />;
  const { v } = dado;
  const titulo = dado.titulo || `Fotos · ${v.rota} · ${n} ${n === 1 ? 'foto' : 'fotos'}`;
  const subtitulo = `${dataCurta(v.dia)} · ${ativo(v.veiculo)}`;
  const f = lista[i];
  const parada = f ? (v.paradas || []).find((p) => p.numero === f.parada) : null;
  const nomeDoArquivo = f ? `foto_${v.rota}_parada-${f.parada}_${fHora(f.registro).replace(':', '')}_${f.tipo}.svg` : '';

  // o deslizar do celular: segue o dedo, sem atraso e sem inércia; troca ao soltar
  const aoApertar = (e) => { if (e.pointerType !== 'mouse' && n > 1) { toque.current = { x: e.clientX, id: e.pointerId }; } };
  const aoMover = (e) => { if (toque.current && e.pointerId === toque.current.id) setArrasto(e.clientX - toque.current.x); };
  const aoSoltar = () => {
    if (!toque.current) return;
    if (arrasto <= -48) passa(1); else if (arrasto >= 48) passa(-1);
    toque.current = null; setArrasto(0);
  };

  return (
    <Modal aberto={aberto} aoFechar={aoFechar} titulo={titulo} subtitulo={subtitulo} tamanho="lg" classe="t08-modal t08-fotos-modal" rotulo={`Fotos da ${v.rota}`}
      rodape={(
        <>
          {n > 1 ? <span className="hl">{celular ? 'Deslize pra passar as fotos' : '← → passam as fotos'}</span> : null}
          <span className="sp" />
          {f ? <button type="button" className="bt s lead" onClick={() => baixaFoto(IMAGEM[f.tipo], nomeDoArquivo)}><Icone de={Download} />Baixar foto</button> : null}
          {celular ? null : <button type="button" className="bt s" onClick={() => aoFechar('fechar')}>Fechar</button>}
        </>
      )}>
      {f ? (
        <div className="phz">
          <div className="t08-fotos-esq">
            <div className="phi" onPointerDown={aoApertar} onPointerMove={aoMover} onPointerUp={aoSoltar} onPointerCancel={aoSoltar}>
              <img src={IMAGEM[f.tipo]} alt={`Foto da parada ${f.parada}: ${NOME_DO_TIPO[f.tipo] || f.tipo}`} draggable={false}
                style={arrasto ? { transform: `translateX(${arrasto}px)` } : undefined} />
              {n > 1 ? (
                <>
                  <button type="button" className="gl t08-seta" aria-label="Foto anterior" style={{ left: 12 }} onClick={() => passa(-1)}><Icone de={ChevronLeft} /></button>
                  <button type="button" className="gl t08-seta" aria-label="Próxima foto" style={{ right: 12 }} onClick={() => passa(1)}><Icone de={ChevronRight} /></button>
                </>
              ) : null}
              <span className="tgx t08-conta" aria-live="polite">{`${i + 1} de ${n}`}</span>
            </div>
            <div className="phk t08-fila" role="group" aria-label="Fila das fotos">
              {lista.map((x, j) => (
                <button key={`${x.parada}-${x.tipo}-${j}`} type="button" className={`phc${j === i ? ' on' : ''}`} aria-pressed={j === i}
                  aria-label={`Foto ${j + 1} de ${n}: parada ${x.parada}, ${fHora(x.registro)}`} onClick={() => setIndice(j)}>
                  <span><img src={IMAGEM[x.tipo]} alt="" draggable={false} /></span>{`P${x.parada} · ${fHora(x.registro)}`}
                </button>
              ))}
            </div>
          </div>
          <div className="t08-fotos-dir">
            <dl className="kvl t08-fotos-kvl">
              <dt>Tipo</dt><dd>{tipoDaFoto(f, v)}</dd>
              <dt>Parada</dt><dd>{parada?.local ? `${f.parada} · ${parada.local}` : String(f.parada)}</dd>
              <dt>Pedido</dt><dd>{f.pedido || MEIA}</dd>
              <dt>Registro</dt><dd className="tab-num">{textoDoRegistro(f.registro)}</dd>
              <dt>Posição</dt><dd className="tab-num">{textoDaPosicao(f.ponto)}</dd>
              <dt>Funcionário</dt><dd>{f.motorista ? <PessoaSeg mat={f.motorista} nome={PESSOAS[f.motorista]?.nome} /> : MEIA}</dd>
            </dl>
            <span className="hl">Hora e posição gravadas pelo app na captura; não dá pra editar.</span>
          </div>
        </div>
      ) : (
        <Estado icone={ImageOff} titulo={dado.vazio || `Nenhuma foto da ${v.rota}`} texto="As fotos chegam com a sincronização do app." classe="t08-fotos-vazio" />
      )}
    </Modal>
  );
}
