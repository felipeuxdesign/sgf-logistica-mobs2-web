// Os campos do assistente que os quadros desenham com a peça das folhas 08 e 15 e que o ds/Campos.jsx não tem igual:
// o stepper com o número que se digita (Tolerância, Raio), a severidade com a etiqueta e o rádio do Agrupar repetições.
import { useRef, useState } from 'react';
import { Minus, Plus, ChevronDown } from 'lucide-react';
import Icone from '../../../ds/Icone.jsx';
import Ancorado from '../../../ds/Ancorado.jsx';
import { Opcoes } from '../../../ds/Lista.jsx';
import { SEVERIDADES, classeSeveridade, textoSeveridade } from '../dados.js';

// o stepper da folha 15: menos, o número com a unidade, mais; o número aceita digitar e vale ao sair do campo
export function Passo({ valor, aoMudar, min = 0, max = 999, passo = 1, unidade, rotulo }) {
  const [txt, setTxt] = useState(null);
  const mostra = txt ?? String(valor ?? '');
  const aplica = () => {
    if (txt == null) return;
    const n = Number(String(txt).replace(/\D/g, ''));
    setTxt(null);
    if (Number.isFinite(n) && String(txt).trim() !== '') aoMudar(n);
  };
  const menos = valor != null && valor <= min; const mais = valor != null && valor >= max;
  return (
    <div className="stp">
      <button type="button" aria-label="Diminuir" className={menos ? 'ds' : undefined} aria-disabled={menos || undefined}
        onClick={() => { if (!menos) aoMudar(Math.max(min, (valor ?? min) - passo)); }}><Icone de={Minus} /></button>
      <span className="v">
        <input className="t01-stp-num" value={mostra} inputMode="numeric" aria-label={rotulo} 
          onChange={(e) => setTxt(e.target.value)} onBlur={aplica} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); aplica(); } }} />
        <i>{unidade}</i>
      </span>
      <button type="button" aria-label="Aumentar" className={mais ? 'ds' : undefined} aria-disabled={mais || undefined}
        onClick={() => { if (!mais) aoMudar(Math.min(max, (valor ?? min) + passo)); }}><Icone de={Plus} /></button>
    </div>
  );
}

export function EtiquetaDaSeveridade({ s }) {
  return <span className={`tgx ${classeSeveridade(s)}`}><i />{textoSeveridade(s)}</span>;
}

// a severidade: a lista de escolha única (Alta, Média, Baixa, alertas.json), com a etiqueta no campo
export function Severidade({ valor, aoMudar }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  return (
    <>
      <button ref={ref} type="button" className={`in in-bt t01-sev${aberto ? ' fc' : ''}`} aria-haspopup="listbox" aria-expanded={aberto}
        aria-label={`Severidade: ${valor ? textoSeveridade(valor) : 'escolha'}`} onClick={() => setAberto((v) => !v)}>
        <span>{valor ? <EtiquetaDaSeveridade s={valor} /> : <span className="pl">Escolha</span>}</span>
        <Icone de={ChevronDown} />
      </button>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop" largura={Math.max(ref.current?.offsetWidth || 212, 212)} rotulo="Severidade">
        <Opcoes titulo={null} tipo="unica" opcoes={SEVERIDADES.map((x) => ({ valor: x.id, rotulo: x.nome }))} valor={valor}
          aoMudar={aoMudar} aoFechar={() => setAberto(false)} semRodape />
      </Ancorado>
    </>
  );
}

// o rádio da folha 08 (a linha com a bolinha), em grupo
export function Radios({ opcoes, valor, aoMudar, rotulo }) {
  const anda = (e, i) => {
    const n = opcoes.length; let j = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % n;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + n) % n;
    if (j == null) return;
    e.preventDefault(); aoMudar(opcoes[j].valor);
    requestAnimationFrame(() => e.currentTarget?.parentElement?.querySelectorAll('[role="radio"]')[j]?.focus());
  };
  return (
    <div role="radiogroup" aria-label={rotulo} style={{ display: 'flex', gap: 'var(--space-5)', height: 32, alignItems: 'center' }}>
      {opcoes.map((o, i) => {
        const on = o.valor === valor;
        return (
          <button key={String(o.valor)} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1} className="ln t01-radio"
            onClick={() => aoMudar(o.valor)} onKeyDown={(e) => anda(e, i)}>
            <span className={`rd${on ? ' on' : ''}`} />{o.rotulo}
          </button>
        );
      })}
    </div>
  );
}
