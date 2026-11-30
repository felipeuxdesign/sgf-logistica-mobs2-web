// Os blocos que não quebram no meio (lei P4), do jeito que os quadros do celular cortam: o ativo quebra só entre
// "V-008 - MOB-9B13 -" e "VUC 3/4 - 2022", e a pessoa só entre "20445 -" e "Rafael Souza". Cada bloco é um texto
// só (vários nós de texto juntos saem com o antisserrilhado diferente do quadro).
import { Fragment } from 'react';
import { ATIVOS, PESSOAS } from '../../../dados/mock.js';

export function AtivoEmBlocos({ cod }) {
  const a = ATIVOS[cod];
  if (!a) return <span className="seg">{cod}</span>;
  return <><span className="seg">{`${a.codigo} | ${a.placa} |`}</span> <span className="seg">{`${a.modelo} - ${a.ano}`}</span></>;
}

export function PessoaEmBlocos({ mat }) {
  const p = PESSOAS[mat];
  if (!p) return <span className="seg">{mat}</span>;
  return <><span className="seg">{`${p.matricula} -`}</span> <span className="seg">{p.nome}</span></>;
}

// um texto corrido com "matrícula - nome" dentro (a linha do tempo): a pessoa entra em blocos, o resto fica como está
const PESSOA = /(\d{5}) - ([A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+(?: (?:d[aeo]s? )?[A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+)*)/g;
export function TextoComPessoa({ texto }) {
  if (!texto) return null;
  const partes = [];
  let ult = 0;
  let m;
  PESSOA.lastIndex = 0;
  while ((m = PESSOA.exec(texto))) {
    if (m.index > ult) partes.push(texto.slice(ult, m.index));
    partes.push({ mat: m[1], nome: m[2] });
    ult = m.index + m[0].length;
  }
  if (ult < texto.length) partes.push(texto.slice(ult));
  return partes.map((p, i) => (typeof p === 'string'
    ? <Fragment key={i}>{p}</Fragment>
    : <Fragment key={i}><span className="seg">{`${p.mat} -`}</span> <span className="seg">{p.nome}</span></Fragment>));
}
