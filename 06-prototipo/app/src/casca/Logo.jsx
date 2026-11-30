// A logo mobs2 LOGISTICS desenhada pelo código com --logo-mark e --logo-type: troca com o tema (notas-de-construcao.md, O claro).
// Vai como imagem, como no quadro (o mesmo arquivo da marca, com as duas cores lidas dos tokens do tema da vez).
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import svg from '@recursos/marca/logo-logistica-escuro.svg?raw';

function enderecoDaLogo() {
  const cs = getComputedStyle(document.documentElement);
  const marca = cs.getPropertyValue('--logo-mark').trim();
  const tipo = cs.getPropertyValue('--logo-type').trim();
  // o arquivo da marca vem com as cores do escuro (o lima e o lilás do M2, desde 02/12); o tema da vez troca as duas
  const corpo = svg.replace(/#aaef00/gi, marca).replace(/#af9bba/gi, tipo);
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(corpo)}`;
}

export default function Logo() {
  const loc = useLocation();
  const [src, setSrc] = useState(enderecoDaLogo);
  // o tema vem do endereço e é aplicado antes (App, Ambiente): relê as cores quando ele muda
  useEffect(() => { setSrc(enderecoDaLogo()); }, [loc.search]);
  return <img src={src} alt="mobs2 Logistics" className="sb-logo-img" />;
}
