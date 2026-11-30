// O recorte de cada tela mora no endereço (P-03): UO, data, período, filtros, busca, ordem, página, item, aba.
// O voltar do navegador devolve a tela como estava, e o link copiado abre igual.
import { useCallback, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// parâmetros do protótipo, que atravessam as telas e o palco (palco.md, O endereço, inteiro)
export const PARAMS_GLOBAIS = ['tema', 'movimento', 'aviso', 'moldura', 'palco', 'formato', 'l', 'a'];

export function useBusca() {
  const loc = useLocation();
  const nav = useNavigate();
  const params = useMemo(() => new URLSearchParams(loc.search), [loc.search]);
  // muda um ou vários parâmetros; null ou '' tira o parâmetro. replace por padrão (não enche o histórico)
  const muda = useCallback((mudancas, { empilha = false } = {}) => {
    const p = new URLSearchParams(window.location.search);
    for (const [k, v] of Object.entries(mudancas)) {
      if (v == null || v === '' || (Array.isArray(v) && v.length === 0)) p.delete(k);
      else p.set(k, Array.isArray(v) ? v.join(',') : String(v));
    }
    const s = p.toString();
    nav({ pathname: window.location.pathname, search: s ? `?${s}` : '' }, { replace: !empilha });
  }, [nav]);
  const pega = useCallback((k, padrao = null) => (params.has(k) ? params.get(k) : padrao), [params]);
  const lista = useCallback((k) => (params.get(k) ? params.get(k).split(',').filter(Boolean) : []), [params]);
  return { params, pega, lista, muda };
}

// leva pra outra tela levando os parâmetros do protótipo (tema, movimento, aviso, moldura) e o recorte dado
export function useVaiPara() {
  const nav = useNavigate();
  return useCallback((caminho, recorte = {}, { substitui = false } = {}) => {
    const atual = new URLSearchParams(window.location.search);
    const p = new URLSearchParams();
    for (const k of PARAMS_GLOBAIS) if (atual.has(k)) p.set(k, atual.get(k));
    for (const [k, v] of Object.entries(recorte)) if (v != null && v !== '') p.set(k, Array.isArray(v) ? v.join(',') : String(v));
    const s = p.toString();
    nav({ pathname: caminho, search: s ? `?${s}` : '' }, { replace: substitui });
  }, [nav]);
}
