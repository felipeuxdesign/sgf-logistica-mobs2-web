// P-09 · O Ao vivo se mexe (06-prototipo/prototipo.md): a cada 30 s ("atualiza em 30 s"), quem está em movimento e tem
// trecho no mock anda um pouco pela rota e para antes da próxima parada. No mock, só o V-014 tem trecho_seguinte, da
// posição das 11:20 até a parada 9 (04-dados/divergencias.md, aviso 6): uns 4 passos de 30 s (_notas/mapas.md, 8).
// A posição nova é só desenho: nenhum número sai daqui (P-08); contagem, status, cartão e textos ficam como no mock.
export const PASSOS = 4; // o quinto passo seria a própria parada: para antes dela

const comprimento = (l) => l.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - l[i][0], p[1] - l[i][1]), 0);

// o ponto a uma fração do trecho, com o rumo do pedaço em que ele cai (graus, 0 no norte, sentido horário)
export function noTrecho(pontos, fracao) {
  const L = comprimento(pontos);
  let alvo = L * fracao;
  for (let i = 1; i < pontos.length; i += 1) {
    const [ax, ay] = pontos[i - 1]; const [bx, by] = pontos[i];
    const seg = Math.hypot(bx - ax, by - ay);
    if (alvo <= seg || i === pontos.length - 1) {
      const u = seg ? Math.min(1, alvo / seg) : 0;
      const rumo = ((Math.atan2(bx - ax, -(by - ay)) * 180) / Math.PI + 360) % 360;
      return { x: ax + (bx - ax) * u, y: ay + (by - ay) * u, rumo };
    }
    alvo -= seg;
  }
  const [x, y] = pontos[pontos.length - 1];
  return { x, y, rumo: 0 };
}

// o rumo novo perto do anterior (sem dar a volta ao contrário quando passa de 360 pra 0)
export function rumoContinuo(anterior, novo) {
  if (anterior == null) return novo;
  let d = novo - (((anterior % 360) + 360) % 360);
  if (d > 180) d -= 360;
  if (d < -180) d += 360;
  return anterior + d;
}
