// O ícone: Lucide 0.460.0, traço 1,75 (folha 03). A classe dá a cor e o traço: i16 no padrão, i14 em chip, etiqueta e
// item de lista. O tamanho segue a classe, ou o `tamanho` quando a peça pede outro (os quadros fazem igual: no celular,
// o Filtros leva o i14 com 16 e o ⋯ leva o i16 com 20).
export default function Icone({ de: Comp, t = 16, tamanho, className = '', style, ...resto }) {
  if (!Comp) return null;
  const classe = t === 14 ? 'i14' : 'i16';
  const px = tamanho ?? (t === 14 || t === 16 ? null : t);
  // o tamanho vai também na base do flex: sem isso, numa linha flex, o flex 0 0 16 do i16 ganhava e o ícone saía com 16
  const estilo = px ? { width: px, height: px, flex: `0 0 ${px}px`, ...style } : style;
  return <Comp className={`${classe} ${className}`.trim()} strokeWidth={1.75} aria-hidden="true" focusable="false" style={estilo} {...resto} />;
}
