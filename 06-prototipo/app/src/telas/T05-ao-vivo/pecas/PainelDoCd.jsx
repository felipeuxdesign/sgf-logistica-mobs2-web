// O Painel do CD (T05-04; folha 11, R4, C-04): quem sai do pátio hoje, com o seletor da UO dentro. A linha de cada
// veículo traz o modelo, a rota com a saída prevista, o motorista com o login, desde quando está no pátio e o status;
// passou da saída e segue no pátio, Atrasado, e sobe pro topo. O resto do pátio vem numa linha, pelo código; sem
// ninguém pra sair, a lista dá lugar a "Ninguém mais sai hoje." e a linha do pátio fica. Abre ao lado da coluna de
// controles, a 62 da borda, em vidro (aparece e anda 4 da direita em 180; some em 120). No celular, é folha de baixo.
import { useRef, useState } from 'react';
import { X, ChevronDown } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import Ancorado from '../../../ds/Ancorado.jsx';
import { Opcoes } from '../../../ds/Lista.jsx';
import { useDica } from '../../../ds/Dica.jsx';
import { usePresenca } from '../../../ds/presenca.js';
import { PessoaSeg } from '../../../dados/blocos.jsx';
import { LISTA_UOS, painelDoCd, nomeDaUo } from '../dados.js';
import { IconeDoMotorista } from '../Painel.jsx';

function Seletor({ uo, aoMudar, bloqueio }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  const d = useDica(bloqueio || '');
  return (
    <div style={{ padding: '0 12px 12px' }}>
      <button ref={ref} type="button" className={`in in-bt${bloqueio ? ' ds' : ''}`} style={{ height: 36 }} aria-haspopup="listbox" aria-expanded={aberto}
        aria-label={`UO: ${bloqueio ? 'nenhuma' : nomeDaUo(uo)}`} aria-disabled={bloqueio ? 'true' : undefined}
        onClick={() => { if (!bloqueio) setAberto((v) => !v); }} {...(bloqueio ? d : {})}>
        <span>{bloqueio ? 'UO' : nomeDaUo(uo)}</span><Icone de={ChevronDown} />
      </button>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop" rotulo="UO" largura={296}>
        <Opcoes titulo="UO" tipo="unica" opcoes={LISTA_UOS.map((u) => ({ valor: u.id, rotulo: u.nome }))} valor={uo} semRodape
          aoMudar={(v) => { if (v) aoMudar(v); }} aoFechar={() => setAberto(false)} />
      </Ancorado>
    </div>
  );
}

// o conteúdo, igual no vidro e na folha
export function ConteudoDoPainelDoCd({ uo, aoMudarUo, semUc }) {
  if (semUc) return <Seletor uo={null} bloqueio="Escolha a unidade de controle primeiro" />;
  const p = painelDoCd(uo);
  return (
    <>
      <Seletor uo={uo} aoMudar={aoMudarUo} />
      {p.saem.length ? (
        <>
          <div className="hl" style={{ display: 'flex', justifyContent: 'space-between', padding: '0 12px 8px' }}><span>Saída prevista hoje</span><span className="tab-num">{p.saem.length}</span></div>
          {p.saem.map((s) => (
            <div key={s.cod} className="t05-cd-item">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, height: 22 }}>
                <b style={{ fontWeight: 600 }}><span className="seg">{s.cod}</span> | <span className="seg">{s.placa}</span></b>
                <span className={`tgx ${s.classe}`.trim()}><i />{s.rotulo}</span>
              </div>
              <span className="hl">{s.linha}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <span><PessoaSeg mat={s.motorista} nome={s.nome} /></span>
                <IconeDoMotorista logado={s.logado} t={14} />
              </span>
              <span className="hl">{s.desde}</span>
            </div>
          ))}
        </>
      ) : <div className="hl" style={{ padding: '0 12px 12px' }}>Ninguém mais sai hoje.</div>}
      {p.patio ? <div className="hl t05-cd-patio">{p.patio}</div> : null}
    </>
  );
}

// no computador e no tablet: o vidro ao lado da coluna de controles
export default function PainelDoCd({ aberto, aoFechar, uo, aoMudarUo, semUc }) {
  const p = usePresenca(aberto);
  if (!p.montado) return null;
  return (
    <div ref={p.ref} data-estado={p.estado} className="gl t05-cd rola so-y cam-pop para-esquerda" role="dialog" aria-label="Painel do CD" data-obstaculo="" data-controle-do-mapa="">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 44, padding: '0 8px 0 12px' }}>
        <span style={{ fontSize: 13, lineHeight: '18px', fontWeight: 600 }}>Painel do CD</span>
        <button type="button" className="bt g io sm" aria-label="Fechar" onClick={aoFechar}><Icone de={X} /></button>
      </div>
      <ConteudoDoPainelDoCd uo={uo} aoMudarUo={aoMudarUo} semUc={semUc} />
    </div>
  );
}
