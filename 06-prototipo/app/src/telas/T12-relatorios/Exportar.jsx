// O modal de exportação de cada relatório (folha 13, Cartão de relatório e exportação; T12-01 a T12-12): o md de 720 da
// folha 09 (800 no Histórico de rastreio), com o título, o subtítulo com o limite (R2), só os filtros do relatório, o rodapé
// que diz o que ele faz (C-142) e o Exportar que espera com o modal aberto (R6). Gerou: baixa a amostra do formato (P-07),
// o modal fecha e o toast confirma (R7). Não gerou: o aviso em cima e Tentar de novo (R8, só pelo endereço).
// Exportado pra quem abre o mesmo modal de outra tela (o Exportar da T07 e o da T11): <ExportarRelatorio relatorioId=... />.
import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { CircleAlert, CircleX, Lock, RefreshCw } from 'lucide-react';
import { Modal } from '../../ds/Camadas.jsx';
import { Campo, Alternador, CampoEscolha } from '../../ds/Campos.jsx';
import Icone from '../../ds/Icone.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { MOCK, casoDeVolume } from '../../dados/mock.js';
import { opcoesDoUsuarioDoLog } from '../../dados/opcoes.js';
import { periodo as fPeriodo, data as fData } from '../../dados/formatos.js';
import { HOJE, diasEntre } from '../../simulacao/relogio.js';
import { arquivoDaAmostra, baixa, esperaDeGerar } from '../../simulacao/baixar.js';
import { CampoData, CampoHora, CampoLista, CampoNumero, FormatoUnico, BotaoExportar } from './pecas/Campos.jsx';
import Previa from './pecas/Previa.jsx';
import {
  porId, modalDe, valoresIniciais, momentoDe, tituloDoAviso, tituloDoToast, NOME_FORMATO,
  opcoesUo, opcoesAtivo, opcoesMotorista, opcoesRota, opcoesRegional, opcoesUoDosEventos, opcoesTipoDeEvento,
  opcoesMotoristaDosEventos, opcoesUoDasTripulacoes, opcoesAtivoDasTripulacoes, opcoesMotoristaDasTripulacoes,
  opcoesModulo, opcoesAcao, opcoesLocalSalvo, rodapeDosLocais,
} from './dados.js';

const GRADE = { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--space-4) var(--space-5)', alignItems: 'start' };
// o que falta, no tom do T12-09 e do T12-12 (Falta o local, Falta o ativo), e o erro do campo vazio (Escolha o ativo)
const FALTA = { data: 'a data', data_inicial: 'a data inicial', hora_inicial: 'a hora inicial', data_final: 'a data final', hora_final: 'a hora final', ativo: 'o ativo', uo: 'a UO', local_salvo: 'o local' };
const ESCOLHA = { data: 'a data', data_inicial: 'a data inicial', hora_inicial: 'a hora inicial', data_final: 'a data final', hora_final: 'a hora final', ativo: 'o ativo', uo: 'a UO', local_salvo: 'o local salvo' };
const NOME_NA_CONTAGEM = { uo: 'UOs', ativo: 'ativos', motorista: 'funcionários', rota: 'rotas', regional: 'regionais' };
const SEM_RESULTADO = {
  ativo: (q) => `Nenhum ativo com “${q}”. Confira o código ou a placa.`,
  motorista: (q) => `Nenhum funcionário com “${q}”. Confira a matrícula ou o nome.`,
};
const AVISO_NAO_GEROU = momentoDe('T12-05').aviso.texto;

// a validação (R5, R10, R12; a matriz: campo obrigatório vazio, data fora da ordem ou depois de hoje): o primeiro problema,
// na ordem dos campos, é o porquê do Exportar bloqueado; o erro do campo vazio só aparece depois de sair dele
export function valida(rel, campos, v, tocados) {
  const erros = {}; const marcas = {}; let bloqueio = null;
  const limite = rel.limite.dias;
  const poe = (b) => { if (!bloqueio) bloqueio = b; };
  for (const c of campos) {
    const x = v[c.id];
    const vazio = x == null || x === '' || (Array.isArray(x) && !x.length);
    if (c.obrigatorio && vazio) {
      poe(`Falta ${FALTA[c.id] || `o campo ${c.rotulo}`}`);
      if (tocados.has(c.id)) erros[c.id] = c.erro_vazio || `Escolha ${ESCOLHA[c.id] || c.rotulo}`;
      continue;
    }
    if (c.tipo === 'data' && x && x > HOJE) { erros[c.id] = 'O relatório vai até hoje'; poe('O relatório vai até hoje'); continue; }
    if (c.id === 'data_inicial' && x && v.data_final && v.data_final <= HOJE) {
      if (v.data_final < x) { erros.data_inicial = 'A data final vem depois da inicial'; marcas.data_final = true; poe('A data final vem depois da inicial'); }
      else if (diasEntre(x, v.data_final) + 1 > limite) { erros.data_inicial = `Período máximo de ${limite} dias`; marcas.data_final = true; poe(`Período acima de ${limite} dias`); }
    }
    if (c.id === 'hora_inicial' && x && v.hora_final && v.data_inicial && v.data_inicial === v.data_final && v.hora_final < x) {
      erros.hora_inicial = 'A hora final vem depois da inicial'; marcas.hora_final = true; poe('A hora final vem depois da inicial');
    }
  }
  return { erros, marcas, bloqueio };
}

// o detalhe do toast (D 28/11, 13): o período (ou o dia, no Boletim), os recortes preenchidos (UO, ativo, local) e o formato
function detalheDoToast(rel, v, opcoesDe) {
  const partes = [v.data ? fData(v.data) : fPeriodo(v.data_inicial, v.data_final)];
  if (v.uo) partes.push(opcoesDe('uo').find((o) => o.valor === v.uo)?.rotulo || v.uo);
  if (v.ativo) partes.push(v.ativo);
  if (v.local_salvo) partes.push(opcoesDe('local_salvo').find((o) => o.valor === v.local_salvo)?.rotulo || v.local_salvo);
  partes.push(NOME_FORMATO[v.formato]);
  return partes.join(' · ');
}

// quem aparece no Log, no período (o mesmo do Usuário do T13-01: os da web pelo e-mail, os do app como matrícula - nome)
const ALTERACOES = [...MOCK.log.alteracoes, ...(casoDeVolume('log-de-90-dias')?.alteracoes_a_mais || [])];
const opcoesUsuario = (ini, fim) => opcoesDoUsuarioDoLog(ALTERACOES, ini, fim);

function comeca(rel, inicial, sessao, aberto) {
  return {
    sessao,
    aberto: !!aberto,
    v: { ...valoresIniciais(rel), ...(inicial?.valores || {}) },
    tocados: new Set(inicial?.tocados || []),
    gerando: !!inicial?.gerando,
    congelado: !!inicial?.gerando, // o T12-04 aberto pelo endereço fica no instante do quadro, sem baixar sozinho
    falhou: !!inicial?.falhou,
    lista: inicial?.lista || null,
    listaPeloEndereco: !!inicial?.lista,
    rolarLista: false,
  };
}

export default function ExportarRelatorio({ relatorioId, aberto, sessao = 0, inicial, aoFechar, aoGerou, aoMexer }) {
  const rel = porId(relatorioId);
  const { faixa, toast } = useGlobal();
  const celular = faixa === 'mob';
  const modal = useMemo(() => modalDe(rel), [rel]);
  const [s, setS] = useState(() => comeca(rel, inicial, sessao, aberto));
  const [espaco, setEspaco] = useState(0);
  const [, setTique] = useState(0);
  const mudouLista = useCallback(() => setTique((t) => t + 1), []);
  const geracao = useRef(0);
  const idPorque = useId();
  // cada abertura recomeça do recorte de abertura do relatório (ou do quadro, pelo endereço); fechado, o conteúdo fica
  // como estava enquanto a caixa some (a camada fica montada, com aberto falso, pra a entrada e a saída animarem)
  if (s.sessao !== sessao || (aberto && !s.aberto)) { setS(comeca(rel, inicial, sessao, aberto)); setEspaco(0); }
  else if (!aberto && s.aberto) setS((o) => ({ ...o, aberto: false }));
  useEffect(() => () => { geracao.current += 1; }, []);

  const v = s.v;
  const set = (p) => setS((o) => ({ ...o, ...(typeof p === 'function' ? p(o) : p) }));
  // qualquer gesto da pessoa dentro do modal tira a referência do endereço: a tela já não é o quadro
  const gesto = () => aoMexer?.();
  // mexer num campo interrompe a geração (M8; D 28/11, 5); trocar a UO da Passagem esvazia o local (D 28/11, 10);
  // trocar o dia do Boletim tira a rota que não tem viagem nele
  const muda = (k) => (x) => {
    gesto();
    if (s.gerando) geracao.current += 1;
    set((o) => {
      const nv = { ...o.v, [k]: x };
      if (rel.id === 'passagem-no-local' && k === 'uo' && x !== o.v.uo) nv.local_salvo = null;
      if (rel.id === 'boletim-de-viagem' && k === 'data' && nv.rota && !opcoesRota(x).some((r) => r.valor === nv.rota)) nv.rota = null;
      return { v: nv, gerando: false, congelado: false };
    });
  };
  const toca = (k) => () => set((o) => (o.tocados.has(k) ? {} : { tocados: new Set([...o.tocados, k]) }));

  const opcoesDe = (id) => {
    switch (id) {
      case 'uo':
        if (rel.id === 'eventos-de-conducao') return opcoesUoDosEventos();
        if (rel.id === 'controle-de-tripulacoes') return opcoesUoDasTripulacoes();
        return opcoesUo();
      case 'ativo': return rel.id === 'controle-de-tripulacoes' ? opcoesAtivoDasTripulacoes() : opcoesAtivo();
      case 'motorista':
        if (rel.id === 'eventos-de-conducao') return opcoesMotoristaDosEventos();
        if (rel.id === 'controle-de-tripulacoes') return opcoesMotoristaDasTripulacoes();
        return opcoesMotorista();
      case 'rota': return opcoesRota(v.data);
      case 'regional': return opcoesRegional();
      // aberto pelo Exportar da T07 com um local que não é salvo (endereço ou ponto no mapa): o local da consulta vem
      // primeiro, com o raio embaixo, e a lista oferece os locais salvos da UO pra trocar (D 28/11, 11)
      case 'local_salvo': return [...(inicial?.localDaConsulta && v.uo === inicial.valores?.uo ? [inicial.localDaConsulta] : []), ...opcoesLocalSalvo(v.uo)];
      case 'tipo_de_evento': return opcoesTipoDeEvento();
      case 'modulo': return opcoesModulo();
      case 'acao': return opcoesAcao();
      case 'usuario': return opcoesUsuario(v.data_inicial, v.data_final);
      default: return [];
    }
  };

  const { erros, marcas, bloqueio } = valida(rel, modal.campos, v, s.tocados);

  const exporta = async () => {
    if (bloqueio || s.gerando) return;
    gesto();
    geracao.current += 1;
    const n = geracao.current;
    const formato = v.formato;
    const detalhe = detalheDoToast(rel, v, opcoesDe);
    set({ gerando: true, congelado: false, falhou: false, lista: null });
    await esperaDeGerar();
    if (geracao.current !== n) return; // cancelou, fechou ou mexeu num campo no meio
    baixa(arquivoDaAmostra(rel.id, formato));
    set({ gerando: false });
    aoGerou?.(rel.id);
    toast({ titulo: tituloDoToast(rel), texto: detalhe });
  };
  // Cancelar, o X e o Esc fecham sem perguntar; no meio da geração, interrompem, sem baixar e sem toast (R6, C-55)
  const fecha = () => { geracao.current += 1; set({ gerando: false, congelado: false }); aoFechar?.(); };
  const abreLista = (id) => () => { gesto(); set({ lista: id, listaPeloEndereco: false, rolarLista: true }); };
  const fechaLista = (id) => (como) => set((o) => (o.lista !== id ? {} : {
    lista: null, rolarLista: false, tocados: como === 'escolheu' || o.tocados.has(id) ? o.tocados : new Set([...o.tocados, id]),
  }));

  // a lista aberta mora dentro do corpo, embaixo do campo; o corpo abre espaço pra ela caber inteira (T12-09: 148 com os
  // 4 locais do CD Barreiro), e a lista aberta pela pessoa rola o corpo até ficar à vista
  useLayoutEffect(() => {
    if (!aberto) return;
    const corpo = document.querySelector('.md.t12-modal .mdb');
    const lista = corpo?.querySelector('.t12-lista:not([data-estado="saindo"])');
    if (!s.lista || !corpo || !lista) { if (espaco) setEspaco(0); return; }
    const base = corpo.getBoundingClientRect().top - corpo.scrollTop;
    // a medida é a do lugar de descanso da lista, sem o deslocamento da entrada (4 pra cima, que anda até 0)
    const anda = new DOMMatrixReadOnly(getComputedStyle(lista).transform === 'none' ? undefined : getComputedStyle(lista).transform).m42;
    const fimLista = lista.getBoundingClientRect().bottom - anda - base;
    const filhos = [...corpo.children].filter((x) => !x.classList.contains('t12-espaco'));
    const fim = filhos.length ? filhos[filhos.length - 1].getBoundingClientRect().bottom - base : 0;
    const vao = parseFloat(getComputedStyle(corpo).rowGap) || 0;
    const h = Math.max(0, Math.ceil(fimLista + 5 - fim - vao));
    if (h !== espaco) { setEspaco(h); return; }
    if (s.rolarLista) {
      const rc = corpo.getBoundingClientRect(); const rl = lista.getBoundingClientRect();
      if (rl.bottom > rc.bottom) corpo.scrollTop += Math.ceil(rl.bottom - rc.bottom) + 8;
      set({ rolarLista: false });
    }
  });

  const renderCampo = (c) => {
    const comum = { rotulo: c.rotulo, obrigatorio: c.obrigatorio, erro: erros[c.id], ajuda: c.ajuda };
    switch (c.tipo) {
      case 'data':
        return <CampoData key={c.id} {...comum} marcaErro={marcas[c.id]} valor={v[c.id]} aoMudar={muda(c.id)} aoSair={toca(c.id)} max={HOJE} />;
      case 'hora':
        return <CampoHora key={c.id} {...comum} marcaErro={marcas[c.id]} valor={v[c.id]} aoMudar={muda(c.id)} aoSair={toca(c.id)} />;
      case 'alternador':
        return (
          <Campo key={c.id} rotulo={c.rotulo}>
            <Alternador rotulo={c.rotulo} valor={v.formato} aoMudar={muda('formato')} opcoes={c.opcoes.map((f) => ({ valor: f, rotulo: NOME_FORMATO[f] }))} />
          </Campo>
        );
      case 'formato_unico':
        return <FormatoUnico key={c.id} rotulo={c.rotulo} texto={NOME_FORMATO[c.opcoes[0]]} />;
      case 'numero': {
        const ajuda = v[c.id] != null ? c.ajuda_com_valor : c.ajuda;
        return <CampoNumero key={c.id} rotulo={c.rotulo} ajuda={ajuda} dica={c.ajuda_com_valor} placeholder={c.vazio} unidade={c.unidade} valor={v[c.id]} aoMudar={muda(c.id)} />;
      }
      case 'tipo_de_evento': case 'modulo': case 'acao': case 'usuario':
        return (
          <CampoEscolha key={c.id} rotulo={c.rotulo} multipla todos={c.vazio} ajuda={c.ajuda} valor={v[c.id] || []} aoMudar={muda(c.id)} opcoes={opcoesDe(c.id)}
            buscaPlaceholder={c.id === 'usuario' ? 'Buscar e-mail, nome ou matrícula' : undefined} />
        );
      default: {
        // as listas de escolha única: UO, Rota, Ativo, Motorista, Regional e Local salvo
        const opcoes = opcoesDe(c.id);
        const doisNiveis = c.id === 'local_salvo';
        return (
          <CampoLista key={c.id} {...comum} valor={v[c.id] ?? null} aoMudar={muda(c.id)} opcoes={opcoes}
            vazio={c.vazio || `Escolha ${ESCOLHA[c.id] || ''}`.trim()} todos={c.obrigatorio ? null : c.vazio}
            aberto={s.lista === c.id} aoAbrir={abreLista(c.id)} aoFechar={fechaLista(c.id)} aoSair={toca(c.id)}
            focoNaAbertura={s.listaPeloEndereco && s.lista === c.id} nome={NOME_NA_CONTAGEM[c.id]} semResultado={SEM_RESULTADO[c.id]}
            duasLinhas={doisNiveis} rodape={doisNiveis ? rodapeDosLocais(v.uo, opcoesLocalSalvo(v.uo).length) : undefined} aoMudarLista={mudouLista} />
        );
      }
    }
  };

  const pares = [];
  for (let i = 0; i < modal.campos.length; i += 2) pares.push(modal.campos.slice(i, i + 2));

  return (
    <Modal aberto={aberto} aoFechar={fecha} titulo={modal.titulo} subtitulo={modal.subtitulo} tamanho="md" largura={modal.largura}
      classe={`t12-modal${['historico-de-rastreio', 'passagem-no-local', 'eventos-de-conducao', 'controle-de-tripulacoes'].includes(rel.id) ? ' t12-novo' : ''}`}
      rodape={(
        <>
          <span className="hl">* obrigatório</span>
          <span className="sp" />
          {s.gerando ? <span className="hl" role="status">Gerando o {NOME_FORMATO[v.formato]}</span>
            : bloqueio ? <span className="blk" id={idPorque}><Icone de={CircleAlert} t={14} />{bloqueio}</span> : null}
          <button type="button" className="bt s" onClick={fecha}>Cancelar</button>
          {s.falhou && !s.gerando
            ? <BotaoExportar rotulo="Tentar de novo" icone={RefreshCw} bloqueio={bloqueio} aoClicar={exporta} idPorque={idPorque} />
            : <BotaoExportar bloqueio={bloqueio} gerando={s.gerando} aoClicar={exporta} idPorque={idPorque} />}
        </>
      )}>
      {s.falhou ? (
        <div className="bn dst" role="alert" style={{ marginBottom: 'var(--space-5)' }}>
          <Icone de={CircleX} />
          <span className="bc"><b>{tituloDoAviso(rel)}</b><span>{AVISO_NAO_GEROU}</span></span>
        </div>
      ) : null}
      {pares.map((par) => (
        <div key={par[0].id} style={GRADE}>
          {par.map(renderCampo)}
          {par.length === 1 ? <span /> : null}
        </div>
      ))}
      {rel.id === 'historico-de-rastreio' && v.ativo ? <Previa acima={v.acima_de_kmh} celular={celular} /> : null}
      {modal.aviso ? (
        <div className="bn sb inf">
          <Icone de={Lock} />
          <span className="bc"><b>{modal.aviso.titulo}</b><span>{modal.aviso.texto}</span></span>
        </div>
      ) : null}
      {espaco > 0 ? <div className="t12-espaco" aria-hidden="true" style={{ height: espaco }} /> : null}
    </Modal>
  );
}
