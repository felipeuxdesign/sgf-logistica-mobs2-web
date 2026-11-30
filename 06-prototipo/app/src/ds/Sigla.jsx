// A sigla da UC e da UO (03-design-system/leis.md, P14): onde o rótulo é curto por natureza (cabeçalho de tabela, aba,
// rótulo de campo, legenda do mapa), a sigla fica, com o nome inteiro na dica do mouse e pro leitor de tela. No toque,
// nada depende da dica: o nome inteiro aparece no título da lista do chip e nas frases que explicam.
import { useDica } from './Dica.jsx';

const NOMES = {
  UC: 'unidade de controle', UCs: 'unidades de controle',
  UO: 'unidade organizacional', UOs: 'unidades organizacionais',
};
const SIGLA = /(?<![A-Za-zÀ-ú-])(UCs|UOs|UC|UO)(?![A-Za-zÀ-ú-])/g;
const maiuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);

export function Sigla({ s }) {
  const d = useDica(maiuscula(NOMES[s]));
  return (
    <abbr className="sigla" {...d}>
      <span aria-hidden="true">{s}</span>
      <span className="ocultar-leitor">{NOMES[s]}</span>
    </abbr>
  );
}

// o texto com cada sigla trocada pela peça (o que não é texto passa como veio)
export function comSiglas(texto) {
  if (typeof texto !== 'string' || !texto.match(SIGLA)) return texto;
  const partes = []; let ult = 0; let i = 0;
  for (const m of texto.matchAll(SIGLA)) {
    if (m.index > ult) partes.push(texto.slice(ult, m.index));
    partes.push(<Sigla key={i += 1} s={m[1]} />);
    ult = m.index + m[1].length;
  }
  if (ult < texto.length) partes.push(texto.slice(ult));
  return partes;
}

// o mesmo texto por extenso, pra nome acessível (aria-label)
export const porExtenso = (texto) => (typeof texto === 'string' ? texto.replace(SIGLA, (s) => NOMES[s]) : texto);

// o rótulo de campo com o nome inteiro (P14, revista em 01/12, pergunta do Felipe no Exportar dos Relatórios): o rótulo
// fica em cima do campo, com a largura dele, e o campo mais estreito com UC ou UO tem lugar pro nome; a primeira letra
// fica maiúscula (`UO` vira `Unidade organizacional`, `UO de saída`, `Unidade organizacional de saída`)
export function nomeInteiro(texto) {
  if (typeof texto !== 'string' || !texto.match(SIGLA)) return texto;
  const t = porExtenso(texto);
  return t.charAt(0).toUpperCase() + t.slice(1);
}
