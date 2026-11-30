// O cartão do ativo em foco (T05-02; folha 11, C-22): 288, preso embaixo à esquerda, a 40 da borda. O motorista com o
// ícone de login (a dica diz desde quando), a ignição, a rota, onde, a etapa, a velocidade, o hodômetro, o progresso, a
// próxima parada, a pontualidade e a hora da posição; o Replay e o Ver viagem. Abre pra cima: aparece e anda 4 de baixo
// em 180 e some em 120 (movimento.md, cartão do ativo). No celular, sobe como folha por cima do painel, cobrindo ele
// inteiro, com a alça e o X (C-132). O que o mock não tem fica com a meia-risca (04-dados/divergencias.md).
import { Fragment, useRef } from 'react';
import { X, History, UserCheck, UserX, CircleAlert } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import { useDica } from '../../../ds/Dica.jsx';
import { usePresenca } from '../../../ds/presenca.js';
import { MEIA } from '../../../dados/formatos.js';
import { textoDoAlerta } from '../dados.js';

const TAG = { ligada: ['suc', 'Ignição ligada'], desligada: ['wrn', 'Ignição desligada'], sem_comunicacao: ['', 'Sem comunicação'] };

function Login({ logado, desde }) {
  const texto = logado ? (desde ? `Logado no app desde ${desde}` : 'Funcionário logado no app') : 'Funcionário sem login no app';
  const d = useDica(texto);
  return (
    <span role="img" aria-label={logado ? 'Funcionário logado no app' : 'Funcionário sem login no app'} style={{ display: 'inline-flex' }} {...d}>
      <Icone de={logado ? UserCheck : UserX} t={14} style={{ color: logado ? 'var(--success)' : 'var(--subtle-foreground)' }} />
    </span>
  );
}

function BotaoVerViagem({ viagem, aoClicar }) {
  const bloqueio = viagem ? null : 'Sem escala hoje';
  const d = useDica(bloqueio || '');
  return (
    <button type="button" className={`bt s sm${bloqueio ? ' ds' : ''}`} style={{ flex: 1 }} aria-disabled={bloqueio ? 'true' : undefined}
      onClick={() => { if (!bloqueio) aoClicar(); }} {...(bloqueio ? d : {})}>Ver viagem</button>
  );
}

function Corpo({ c, celular, comAlerta, aoFechar, aoReplay, aoVerViagem, refX }) {
  const [classe, rotulo] = TAG[c.ignicao] || TAG.sem_comunicacao;
  return (
    <>
      {comAlerta && c.alertas.length ? (
        <div className="bn dst t05-alerta" role="status">
          <Icone de={CircleAlert} />
          <span className="bc">{c.alertas.map((al) => <b key={al.id}>{textoDoAlerta(al)}</b>)}</span>
        </div>
      ) : null}
      <div className="t05-cartao-cabeca" style={{ padding: celular ? '8px 8px 8px 16px' : '12px 8px 8px 12px' }}>
        <span className="av">{c.iniciais}</span>
        <span className="t05-cartao-quem">
          <b style={{ fontWeight: 600 }}><span className="seg">{c.cod}</span> | <span className="seg">{c.placa}</span></b>
          <span className="hl"><span className="seg">{c.modelo}</span></span>
          <span className="hl t05-cartao-motorista">
            {c.nome ? (celular ? <><span className="seg">{`${c.motorista} -`}</span> <span className="seg">{c.nome}</span></> : `${c.motorista} - ${c.nome}`) : MEIA}
            <Login logado={c.logado} desde={c.logadoDesde} />
          </span>
        </span>
        <button ref={refX} type="button" className="bt g io sm" aria-label="Fechar" onClick={aoFechar}><Icone de={X} /></button>
      </div>
      <div style={{ display: 'flex', gap: 6, padding: '0 12px 10px' }}>
        <span className={`tgx ${classe}`.trim()}><i />{rotulo}</span>
        {c.rota ? <span className="tgx">{c.rota}</span> : (c.foraDeEscala ? <span className="tgx">Fora de escala</span> : null)}
      </div>
      <dl className="kvl t05-cartao-kvl rola so-y">
        {c.linhas.map(([dt, dd, tipo]) => (
          <Fragment key={dt}><dt>{dt}</dt><dd style={tipo === 'atraso' ? { color: 'var(--warning-fg)' } : undefined}>{dd}</dd></Fragment>
        ))}
      </dl>
      <div className="t05-cartao-pe">
        <button type="button" className="bt s sm lead" style={{ flex: 1 }} onClick={aoReplay}><Icone de={History} />Replay</button>
        <BotaoVerViagem viagem={c.viagem} aoClicar={aoVerViagem} />
      </div>
    </>
  );
}

// o cartão: a camada fica sempre montada pelo mecanismo de presença; com o foco vazio, sai e desmonta
export default function Cartao({ cartao, aberto, celular, comAlerta, aoFechar, aoReplay, aoVerViagem, minAltura }) {
  const p = usePresenca(aberto && !!cartao);
  const ultimo = useRef(cartao);
  if (cartao) ultimo.current = cartao;
  const c = cartao || ultimo.current;
  if (!p.montado || !c) return null;
  if (celular) {
    return (
      <div ref={p.ref} data-estado={p.estado} role="dialog" aria-label={c.cod} className="t05-cartao-mob cam-folha" data-controle-do-mapa=""
        style={{ minHeight: minAltura }}>
        <div className="t05-alca-cartao"><i /></div>
        <Corpo c={c} celular comAlerta={comAlerta} aoFechar={aoFechar} aoReplay={aoReplay} aoVerViagem={aoVerViagem} />
      </div>
    );
  }
  return (
    <div ref={p.ref} data-estado={p.estado} role="dialog" aria-label={c.cod} className="t05-cartao cam-pop para-cima" data-obstaculo="" data-controle-do-mapa="">
      <Corpo c={c} comAlerta={comAlerta} aoFechar={aoFechar} aoReplay={aoReplay} aoVerViagem={aoVerViagem} />
    </div>
  );
}
