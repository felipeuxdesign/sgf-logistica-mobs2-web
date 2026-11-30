// Texto com os blocos que não quebram no meio (lei P4): "matrícula - nome", o código da rota e do ativo e a placa ficam
// inteiros; a última palavra não fica sozinha na linha de baixo, como nos quadros. Uso: <Blocos texto="..." />
import { Fragment } from 'react';
import { NB } from './formatos.js';

const PESSOA = /(\d{5}) - ([A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+(?: (?:d[aeo]s? )?[A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]+)*)|\b((?:R|V)-\d{3}|MOB-\d[A-Z]\d{2})\b/g;

function viuva(s) {
  const i = s.lastIndexOf(' ');
  return i > 0 ? s.slice(0, i) + NB + s.slice(i + 1) : s;
}

export function Blocos({ texto, semViuva = true }) {
  if (!texto) return null;
  const partes = [];
  let ult = 0;
  let m;
  PESSOA.lastIndex = 0;
  while ((m = PESSOA.exec(texto))) {
    if (m.index > ult) partes.push(texto.slice(ult, m.index));
    partes.push(m[3] ? { cod: m[3] } : { mat: m[1], nome: m[2] });
    ult = m.index + m[0].length;
  }
  if (ult < texto.length) partes.push(texto.slice(ult));
  // a última palavra do texto corrido não quebra sozinha
  if (semViuva) {
    const i = partes.length - 1;
    if (typeof partes[i] === 'string') partes[i] = viuva(partes[i]);
  }
  return partes.map((p, i) => {
    if (typeof p === 'string') return <Fragment key={i}>{p}</Fragment>;
    if (p.cod) return <span key={i} className="seg">{p.cod}</span>;
    return <Fragment key={i}><span className="seg">{p.mat}</span> - <span className="seg">{p.nome}</span></Fragment>;
  });
}

// a pessoa no formato da casa, com cada parte inteira
export function PessoaSeg({ mat, nome }) {
  if (!mat) return <span className="seg">{nome}</span>;
  return <><span className="seg">{mat}</span> - <span className="seg">{nome}</span></>;
}
