// Os modais da T04 (todos md de 720, folha 09): Configurar a linha (T04-01), Nova linha (T04-02), o motivo (T04-04),
// a janela (T04-06), a lista de destinatários (T04-10), Editar identidade e acesso (T04-11), a assinatura (T04-13) e o
// histórico de envio (T04-14; no celular, a folha de baixo). Cada formulário guarda o que mudou: fechar com alteração
// abre o Sair sem salvar (C-53); o botão de salvar carrega um instante e fecha; bloqueado, diz o porquê ao lado (P7).
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Ban, Check, ChevronDown, CircleAlert, CircleX, Info, LoaderCircle, Mail, Pencil, Plus, RefreshCw, Search, Trash2, X } from 'lucide-react';
import Icone from '../../ds/Icone.jsx';
import Ancorado from '../../ds/Ancorado.jsx';
import { Opcoes } from '../../ds/Lista.jsx';
import { Modal, SairSemSalvar, FolhaDeBaixo } from '../../ds/Camadas.jsx';
import { Campo, CampoTexto, CampoEscolha, CampoHora, Alternador, Interruptor, Stepper } from '../../ds/Campos.jsx';
import Tabela from '../../ds/Tabela.jsx';
import { useDica } from '../../ds/Dica.jsx';
import { numero, bate, MEIA } from '../../dados/formatos.js';
import { tempoDoToken } from '../../ds/presenca.js';
import { HOJE } from '../../simulacao/relogio.js';
import {
  nomeDaLinha, textoAtivos, ORDEM_DOS_MODELOS, OPERACAO, GRUPOS, BASE, nomeUo, DIAS_DA_SEMANA, ROTULO_DIA, iniciais,
  pessoaDoContato, RELATORIOS, RELATORIO, camposDoEscopo, opcoesDoCampo, NOME_FREQUENCIA, DIA_SEMANA_LONGO,
  candidatosADestinatario, chaveDoDestinatario, nomeDoDestinatario, emailDoDestinatario, nomeDoRelatorio,
  linhasDoHistorico, avisoDoHistorico, subtituloDoHistorico, dataHoraCurta, NOME_SITUACAO_HIST, TENTATIVAS, INTERVALO_MIN,
} from './dados.js';
import { OpcaoUnica, CampoDataComVazio, Bloqueio, BotaoDoRodape, NoCabecalhoDoModal, useFocoAoAbrir } from './pecas.jsx';
import { DICA } from './abas.jsx';

const esperaCurta = () => new Promise((r) => setTimeout(r, Math.max(tempoDoToken('--dur-spin'), 400)));

// o formulário: o que abriu, o que está agora e se mudou. A camada fica montada fechada e o formulário nasce de novo a
// cada vez que ela abre (o `?ref=` já nasce aberto, com o dado do quadro); o que mais a tela guarda recomeça junto
function useFormulario(fazInicial, aberto, n, aoReiniciar) {
  const [v, setV] = useState(fazInicial);
  const base = useRef(undefined);
  if (base.current === undefined) base.current = JSON.stringify(v);
  const montou = useRef(false);
  useLayoutEffect(() => {
    if (!montou.current) { montou.current = true; return; }
    if (!aberto) return;
    const x = fazInicial();
    base.current = JSON.stringify(x);
    setV(x);
    aoReiniciar?.();
  }, [aberto, n]); // eslint-disable-line react-hooks/exhaustive-deps
  const muda = (k) => (x) => setV((o) => ({ ...o, [k]: x }));
  return { v, setV, muda, sujo: JSON.stringify(v) !== base.current };
}

// o modal de formulário: Cancelar, o X e o Esc fecham; com alteração, o Sair sem salvar entra por cima (C-53)
function ModalDeFormulario({ aberto, aoFechar, sujo, titulo, subtitulo, rodape, children, semX, refCorpo, classe = '' }) {
  const [perguntando, setPerguntando] = useState(false);
  useEffect(() => { if (!aberto) setPerguntando(false); }, [aberto]);
  const tenta = () => { if (sujo) setPerguntando(true); else aoFechar(); };
  return (
    <>
      <Modal aberto={aberto} aoFechar={tenta} titulo={titulo} subtitulo={subtitulo} tamanho="md" classe={`t04 t04-md ${classe}`} semX={semX}
        rodape={typeof rodape === 'function' ? rodape(tenta) : rodape}>
        <div ref={refCorpo} style={{ display: 'contents' }}>{typeof children === 'function' ? children(tenta) : children}</div>
      </Modal>
      <SairSemSalvar aberto={aberto && perguntando} aoContinuar={() => setPerguntando(false)} aoSair={() => { setPerguntando(false); aoFechar(); }} />
    </>
  );
}

// o rodapé de formulário: o asterisco, o porquê do bloqueio, Cancelar e o botão de salvar
function Rodape({ tenta, obrigatorio = true, nota, bloqueio, rotulo, carregando, aoSalvar }) {
  return (
    <>
      {nota ? <span className="hl">{nota}</span> : obrigatorio ? <span className="hl">* obrigatório</span> : null}
      <span className="sp" />
      <Bloqueio texto={bloqueio} />
      <button type="button" className="bt s" onClick={tenta}>Cancelar</button>
      <BotaoDoRodape rotulo={rotulo} bloqueio={bloqueio} carregando={carregando} aoClicar={aoSalvar} bloqueioSemDica />
    </>
  );
}

// o campo de número com a unidade à direita (folha 08): aceita só número; vazio e zero dizem o que falta ao sair
function CampoNumero({ rotulo, ajuda, valor, aoMudar, unidade, decimal = false, milhar = false, aceitaZero = false, opcional = false, largo = false, obrigatorio }) {
  const [tocou, setTocou] = useState(false);
  const limpa = (t) => {
    if (decimal) { const s = t.replace(/[^\d,]/g, ''); const [a, b] = s.split(','); return b === undefined ? a : `${a},${b.slice(0, 2)}`; }
    return t.replace(/\D/g, '');
  };
  const mostra = milhar && valor ? Number(valor).toLocaleString('pt-BR') : valor;
  const n = valor === '' || valor == null ? null : Number(String(valor).replace(',', '.'));
  const erro = !tocou ? null : (n == null ? (opcional ? null : 'Preencha o valor.') : (!aceitaZero && n === 0 ? 'Precisa ser maior que zero.' : null));
  return (
    <div className={largo ? undefined : 't04-num'}>
      <CampoTexto rotulo={rotulo} obrigatorio={obrigatorio} ajuda={ajuda} erro={erro} valor={mostra ?? ''} sufixo={unidade} inputMode={decimal ? 'decimal' : 'numeric'}
        aoMudar={(t) => aoMudar(limpa(t))} aoSair={() => setTocou(true)} />
    </div>
  );
}
const numeroValido = (v, { aceitaZero = false, opcional = false } = {}) => {
  if (v === '' || v == null) return opcional;
  const n = Number(String(v).replace(',', '.'));
  return Number.isFinite(n) && (aceitaZero ? n >= 0 : n > 0);
};

// ================================================================ Configurar a linha (T04-01)
export function valoresDaLinha(l) {
  return {
    velocidade: String(l.velocidade_max_kmh ?? ''), usaLimite: !!l.usa_limite_da_via, tolerancia: String(l.tolerancia_velocidade_pct ?? ''),
    parada: l.parada_nao_prevista_s == null ? '' : String(l.parada_nao_prevista_s / 60), atendimento: l.atendimento_s == null ? '' : String(l.atendimento_s / 60),
    capacidade: String(l.capacidade_volumes ?? ''), peso: l.capacidade_t == null ? '' : String(Math.round(l.capacidade_t * 1000)),
    pausa: l.pausa_minima_s == null ? '' : String(l.pausa_minima_s / 60), jornada: l.jornada_max_s == null ? '' : String(l.jornada_max_s / 3600),
    custo: l.custo_por_km == null ? '' : l.custo_por_km.toFixed(2).replace('.', ','),
  };
}
function linhaComValores(l, v) {
  const num = (x) => (x === '' || x == null ? null : Number(String(x).replace(',', '.')));
  return {
    ...l, velocidade_max_kmh: num(v.velocidade), usa_limite_da_via: v.usaLimite, tolerancia_velocidade_pct: num(v.tolerancia),
    parada_nao_prevista_s: num(v.parada) == null ? null : num(v.parada) * 60, atendimento_s: num(v.atendimento) == null ? null : num(v.atendimento) * 60,
    capacidade_volumes: num(v.capacidade), capacidade_t: num(v.peso) == null ? null : num(v.peso) / 1000,
    pausa_minima_s: num(v.pausa) == null ? null : num(v.pausa) * 60, jornada_max_s: num(v.jornada) == null ? null : num(v.jornada) * 3600,
    custo_por_km: num(v.custo),
  };
}
const Grade = ({ children }) => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--space-4) var(--space-5)', alignItems: 'start' }}>{children}</div>;
const Secao = ({ children }) => <span className="ysh" style={{ marginTop: 4 }}>{children}</span>;

export function ModalConfigurar({ aberto, n, linha, outras, nova, aoFechar, aoSalvar }) {
  const [copiada, setCopiada] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const f = useFormulario(() => valoresDaLinha(linha), aberto, n, () => { setCopiada(null); setCarregando(false); });
  const { v, muda } = f;
  const ok = numeroValido(v.velocidade) && numeroValido(v.tolerancia, { aceitaZero: true }) && numeroValido(v.parada) && numeroValido(v.atendimento)
    && numeroValido(v.capacidade) && numeroValido(v.peso) && numeroValido(v.pausa, { opcional: true }) && numeroValido(v.jornada) && numeroValido(v.custo);
  const salva = async () => { setCarregando(true); await esperaCurta(); setCarregando(false); aoSalvar(linhaComValores(linha, v)); };
  const nAtivos = linha.ativos.length;
  const nota = nAtivos ? `Vale pros ${textoAtivos(nAtivos)} na próxima sincronização do app.`.replace('pros 1 ativo', 'pro 1 ativo') : 'Vale pros ativos da linha na próxima sincronização do app.';
  return (
    <ModalDeFormulario aberto={aberto} aoFechar={aoFechar} sujo={f.sujo || !!nova} titulo={nomeDaLinha(linha)} subtitulo={`${linha.base ? 'Modelo base · ' : ''}${textoAtivos(nAtivos)}`} semX
      rodape={(tenta) => <Rodape tenta={tenta} nota={nota} bloqueio={ok ? null : 'Preencha os valores'} rotulo="Salvar" carregando={carregando} aoSalvar={salva} />}>
      {(tenta) => (
        <>
          <NoCabecalhoDoModal>
            <div style={{ width: 200, alignSelf: 'center', marginRight: 4 }}>
              <CampoEscolha largura="100%" placeholder="Copiar de outra linha" valor={copiada} opcoes={outras.map((o) => ({ valor: o.id, rotulo: nomeDaLinha(o) }))}
                aoMudar={(id) => { const o = outras.find((x) => x.id === id); if (!o) return; setCopiada(id); f.setV(valoresDaLinha(o)); }} />
            </div>
            <button type="button" className="bt g io" aria-label="Fechar" onClick={tenta}><Icone de={X} /></button>
          </NoCabecalhoDoModal>
          <Secao>Velocidade</Secao>
          <Grade>
            <CampoNumero rotulo="Velocidade máxima" valor={v.velocidade} aoMudar={muda('velocidade')} unidade="km/h" />
            <Campo rotulo="Usar limite da via" ajuda="Vale o menor entre a via e o máximo." largura="auto">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 32 }}>
                <Interruptor ligado={v.usaLimite} aoMudar={muda('usaLimite')} rotulo="Usar limite da via" />
                <span style={{ fontSize: 13 }}>{v.usaLimite ? 'ligado' : 'desligado'}</span>
              </div>
            </Campo>
          </Grade>
          <Grade>
            <CampoNumero rotulo="Tolerância" ajuda="Acima do limite antes de virar violação." valor={v.tolerancia} aoMudar={muda('tolerancia')} unidade="%" aceitaZero />
            <span />
          </Grade>
          <Secao>Paradas e entregas</Secao>
          <Grade>
            <CampoNumero rotulo="Parada não prevista depois de" valor={v.parada} aoMudar={muda('parada')} unidade="min" />
            <CampoNumero rotulo="Tempo de atendimento padrão" ajuda="Entra no previsto da rota quando a planilha não informa." valor={v.atendimento} aoMudar={muda('atendimento')} unidade="min" />
          </Grade>
          <Secao>Carga e jornada</Secao>
          <Grade>
            <CampoNumero rotulo="Capacidade" valor={v.capacidade} aoMudar={muda('capacidade')} unidade="volumes" />
            <CampoNumero rotulo="Peso máximo" valor={v.peso} aoMudar={muda('peso')} unidade="kg" milhar />
          </Grade>
          <Grade>
            <CampoNumero rotulo="Pausa mínima" valor={v.pausa} aoMudar={muda('pausa')} unidade="min" opcional />
            <CampoNumero rotulo="Jornada máxima" valor={v.jornada} aoMudar={muda('jornada')} unidade="h" />
          </Grade>
          <Secao>Custo</Secao>
          <Grade>
            <CampoNumero rotulo="Custo por km" ajuda="Referência do custo previsto das rotas deste modelo." valor={v.custo} aoMudar={muda('custo')} unidade="R$/km" decimal />
            <span />
          </Grade>
        </>
      )}
    </ModalDeFormulario>
  );
}

// ================================================================ Nova linha (T04-02)
export function ModalNovaLinha({ aberto, n, linhas, inicial, aoFechar, aoCriar }) {
  const [carregando, setCarregando] = useState(false);
  const f = useFormulario(() => inicial || { modelo: null, ano: '', operacao: null, copiar: null }, aberto, n, () => setCarregando(false));
  const { v, setV } = f;
  const opModelos = ORDEM_DOS_MODELOS.map((m) => ({ valor: m, rotulo: m }));
  const opOper = Object.entries(OPERACAO).map(([valor, rotulo]) => ({ valor, rotulo }));
  const opCopiar = linhas.map((l) => ({ valor: l.id, rotulo: nomeDaLinha(l) }));
  // escolher o modelo traz a linha base dele em Copiar valores de, e a operação dela, se ainda vazios
  const escolheModelo = (m) => setV((o) => {
    const base = linhas.find((l) => l.modelo === m && l.base) || linhas.find((l) => l.modelo === m);
    const copiar = o.copiar || base?.id || null;
    const fonte = linhas.find((l) => l.id === copiar);
    return { ...o, modelo: m, copiar, operacao: o.operacao || fonte?.operacao || null };
  });
  const repetida = v.modelo && /^\d{4}$/.test(v.ano) && v.operacao && linhas.some((l) => l.modelo === v.modelo && String(l.ano) === v.ano && l.operacao === v.operacao);
  const bloqueio = !v.modelo || !/^\d{4}$/.test(v.ano) ? 'Escolha o modelo e o ano'
    : !v.operacao ? 'Escolha a operação' : !v.copiar ? 'Escolha de onde copiar os valores' : repetida ? 'Essa linha já existe' : null;
  const cria = async () => {
    setCarregando(true); await esperaCurta(); setCarregando(false);
    const fonte = linhas.find((l) => l.id === v.copiar);
    aoCriar({ ...fonte, id: `${v.modelo}-${v.ano}-${v.operacao}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'), modelo: v.modelo, ano: Number(v.ano), operacao: v.operacao, base: false, ativos: [] });
  };
  return (
    <ModalDeFormulario aberto={aberto} aoFechar={aoFechar} sujo={f.sujo} titulo="Nova linha de parâmetros" subtitulo="Um modelo, um ano e uma operação"
      rodape={(tenta) => <Rodape tenta={tenta} bloqueio={bloqueio} rotulo="Criar e configurar" carregando={carregando} aoSalvar={cria} />}>
      <Grade>
        <CampoEscolha rotulo="Modelo" obrigatorio valor={v.modelo} opcoes={opModelos} aoMudar={escolheModelo} />
        <CampoTexto rotulo="Ano" obrigatorio valor={v.ano} inputMode="numeric" maxLength={4} aoMudar={(t) => setV((o) => ({ ...o, ano: t.replace(/\D/g, '').slice(0, 4) }))} />
        <CampoEscolha rotulo="Operação" dica={DICA.operacao} ajuda="Urbana, metropolitana ou rodoviária." valor={v.operacao} opcoes={opOper} aoMudar={(x) => setV((o) => ({ ...o, operacao: x }))} />
        <CampoEscolha rotulo="Copiar valores de" ajuda="Depois dá pra ajustar cada valor." valor={v.copiar} opcoes={opCopiar} aoMudar={(x) => setV((o) => ({ ...o, copiar: x }))} />
      </Grade>
    </ModalDeFormulario>
  );
}

// ================================================================ O motivo (T04-04 e o editar)
export function ModalMotivo({ aberto, n, motivo, inicial, aoFechar, aoSalvar }) {
  const comeco = () => (motivo
    ? { nome: motivo.nome, grupo: motivo.grupo, quem: motivo.quem_escolhe, foto: motivo.foto_obrigatoria, cliente: motivo.do_cliente, ativo: motivo.status !== 'inativo' }
    : inicial || { nome: '', grupo: null, quem: 'motorista', foto: false, cliente: false, ativo: true });
  const [carregando, setCarregando] = useState(false);
  const f = useFormulario(comeco, aberto, n, () => setCarregando(false));
  const { v, muda } = f;
  const corpo = useRef(null);
  useFocoAoAbrir(corpo, aberto);
  const bloqueio = !v.nome.trim() && !v.grupo ? 'Dê um nome e escolha o grupo' : !v.nome.trim() ? 'Dê um nome ao motivo' : !v.grupo ? 'Escolha o grupo' : null;
  const salva = async () => {
    setCarregando(true); await esperaCurta(); setCarregando(false);
    aoSalvar({
      ...(motivo || { id: `novo-${n}-${v.nome.trim().toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-')}`, usos_30_dias: 0 }),
      nome: v.nome.trim(), grupo: v.grupo, quem_escolhe: v.quem, foto_obrigatoria: v.foto, do_cliente: v.cliente, status: v.ativo ? 'ativo' : 'inativo',
    });
  };
  const linhaSw = (rot, sub, k) => (
    <div className="ysr"><span className="yst"><span>{rot}</span><small className="hl">{sub}</small></span><Interruptor ligado={v[k]} aoMudar={muda(k)} rotulo={rot} /></div>
  );
  return (
    <ModalDeFormulario aberto={aberto} aoFechar={aoFechar} sujo={f.sujo} titulo={motivo ? motivo.nome : 'Novo motivo'} subtitulo="Desfecho que o funcionário escolhe no app" refCorpo={corpo}
      rodape={(tenta) => <Rodape tenta={tenta} bloqueio={bloqueio} rotulo="Salvar motivo" carregando={carregando} aoSalvar={salva} />}>
      <CampoTexto rotulo="Nome" obrigatorio ajuda="Aparece no app do funcionário, na lista de motivos." valor={v.nome} aoMudar={muda('nome')} maxLength={60} />
      <OpcaoUnica rotulo="Grupo" obrigatorio valor={v.grupo} aoMudar={muda('grupo')} opcoes={GRUPOS.map((g) => ({ valor: g.id, rotulo: g.nome }))} />
      <OpcaoUnica rotulo="Quem escolhe" ajuda="Motivo da torre não aparece no app." valor={v.quem} aoMudar={muda('quem')} opcoes={[{ valor: 'motorista', rotulo: 'funcionário' }, { valor: 'torre', rotulo: 'torre' }]} />
      <div className="ysw">
        {linhaSw('Exigir foto da situação', 'O app só fecha a não-entrega com a foto.', 'foto')}
        {linhaSw('Motivo do cliente', 'Conta à parte no relatório de entregas, sem pesar no funcionário.', 'cliente')}
        {linhaSw('Ativo no app', 'Desligado, some da lista no próximo sincronismo.', 'ativo')}
      </div>
    </ModalDeFormulario>
  );
}

// ================================================================ A janela (T04-06 e o editar)
const TODOS = '__todos';
export function ModalJanela({ aberto, n, janela, inicial, aoFechar, aoSalvar }) {
  const de = (j) => ({ uo: j.uo, modelo: j.modelo ?? TODOS, das: j.das, ate: j.ate, tolerancia: Math.round(j.tolerancia_s / 60), dias: j.dias, inicio: j.vigencia.inicio, fim: j.vigencia.fim });
  const comeco = () => (janela ? de(janela) : inicial ? de(inicial) : { uo: null, modelo: null, das: null, ate: null, tolerancia: 10, dias: [], inicio: null, fim: null });
  const [carregando, setCarregando] = useState(false);
  const f = useFormulario(comeco, aberto, n, () => setCarregando(false));
  const { v, muda, setV } = f;
  const fimAntes = v.inicio && v.fim && v.fim < v.inicio;
  const bloqueio = !v.uo || !v.modelo ? 'Escolha a unidade organizacional e o modelo' : !v.das || !v.ate ? 'Preencha o horário' : !v.dias.length ? 'Marque ao menos um dia'
    : !v.inicio ? 'Escolha o início da vigência' : fimAntes ? 'O fim da vigência vem depois do início' : null;
  const salva = async () => {
    setCarregando(true); await esperaCurta(); setCarregando(false);
    aoSalvar({
      ...(janela || { id: `nova-${n}-${v.uo}-${v.modelo}-${v.inicio}`, status: null }),
      uo: v.uo, modelo: v.modelo === TODOS ? null : v.modelo, das: v.das, ate: v.ate, dias: DIAS_DA_SEMANA.filter((d) => v.dias.includes(d)),
      tolerancia_s: v.tolerancia * 60, vigencia: { inicio: v.inicio, fim: v.fim || null }, status: janela && janela.status === 'vigencia_vencida' && (!v.fim || v.fim >= HOJE) ? null : (janela?.status ?? null),
    });
  };
  const titulo = janela ? `${nomeUo(janela.uo)} · ${janela.modelo ?? 'todos os modelos'}` : 'Nova janela de atividade';
  const alterna = (d) => setV((o) => ({ ...o, dias: o.dias.includes(d) ? o.dias.filter((x) => x !== d) : [...o.dias, d] }));
  return (
    <ModalDeFormulario aberto={aberto} aoFechar={aoFechar} sujo={f.sujo} titulo={titulo} subtitulo="Vale pros ativos do modelo nessa unidade organizacional."
      rodape={(tenta) => <Rodape tenta={tenta} bloqueio={bloqueio} rotulo="Salvar janela" carregando={carregando} aoSalvar={salva} />}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--space-4) var(--space-5)' }}>
        <CampoEscolha rotulo="UO" obrigatorio largura="auto" valor={v.uo} opcoes={BASE.uos.map((u) => ({ valor: u.id, rotulo: u.nome }))} aoMudar={muda('uo')} />
        <CampoEscolha rotulo="Modelo" obrigatorio largura="auto" valor={v.modelo} opcoes={[{ valor: TODOS, rotulo: 'Todos os modelos' }, ...ORDEM_DOS_MODELOS.map((m) => ({ valor: m, rotulo: m }))]} aoMudar={muda('modelo')} />
        <Campo rotulo="Horário" obrigatorio largura="auto">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <div className="t04-hora" style={{ flex: 1 }}><CampoHora rotulo="Horário inicial" valor={v.das} aoMudar={muda('das')} /></div>
            <span className="hl">até</span>
            <div className="t04-hora" style={{ flex: 1 }}><CampoHora rotulo="Horário final" valor={v.ate} aoMudar={muda('ate')} /></div>
          </div>
        </Campo>
        <Stepper rotulo="Tolerância" ajuda="Atraso aceito antes de virar alerta." valor={v.tolerancia} aoMudar={muda('tolerancia')} sufixo="min" />
      </div>
      <Campo rotulo="Dias" obrigatorio largura="auto">
        <div className="row" style={{ gap: 6 }} role="group" aria-label="Dias">
          {DIAS_DA_SEMANA.map((d) => (
            <button key={d} type="button" className={`tch${v.dias.includes(d) ? ' on' : ''}`} aria-pressed={v.dias.includes(d)} style={{ minWidth: 0, flex: 1 }} onClick={() => alterna(d)}>{ROTULO_DIA[d]}</button>
          ))}
        </div>
      </Campo>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--space-4) var(--space-5)' }}>
        <CampoDataComVazio rotulo="Vigência a partir de" obrigatorio valor={v.inicio} aoMudar={muda('inicio')} />
        <CampoDataComVazio rotulo="Até" valor={v.fim} aoMudar={muda('fim')} vazio="Sem data de fim" erro={fimAntes ? 'O fim da vigência vem depois do início.' : null} />
      </div>
    </ModalDeFormulario>
  );
}

// ================================================================ A lista de destinatários (T04-10 e o editar)
function tagDaPessoa(p) {
  if (!p.telefone) return <span className="tgx ">só e-mail</span>;
  if (p.optin !== 'aceito') return <span className="tgx wrn">opt-in pendente</span>;
  return null;
}
const contatoDaPessoa = (p) => [p.telefone, p.email].filter(Boolean).join(' · ');
const emailValido = (t) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t.trim());

// a linha de cadastro da pessoa, no fim da lista (Adicionar pessoa) ou no lugar dela (o lápis): nome, telefone e e-mail
function LinhaDeCadastro({ pessoa, aoConfirmar, aoCancelar }) {
  const [p, setP] = useState(pessoa || { nome: '', telefone: '', email: '' });
  const [tentou, setTentou] = useState(false);
  const ref = useRef(null);
  useEffect(() => { ref.current?.querySelector('input')?.focus(); }, []);
  const falta = !p.nome.trim() ? 'Dê o nome da pessoa' : !p.telefone?.trim() && !p.email?.trim() ? 'Informe o telefone ou o e-mail' : p.email?.trim() && !emailValido(p.email) ? 'Confira o e-mail' : null;
  const ok = () => { setTentou(true); if (!falta) aoConfirmar({ ...p, nome: p.nome.trim(), telefone: p.telefone?.trim() || null, email: p.email?.trim() || null }); };
  const tecla = (e) => { if (e.key === 'Enter') { e.preventDefault(); ok(); } if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); aoCancelar(); } };
  return (
    <div className="ydr t04-cadastro" ref={ref} onKeyDown={tecla}>
      <span className="av">{iniciais(p.nome) || <Icone de={Plus} />}</span>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <div className={`in${tentou && !p.nome.trim() ? ' er' : ''}`} style={{ flex: '1 1 0', minWidth: 0 }}><input className="in-campo-texto" aria-label="Nome" placeholder="Nome" value={p.nome} onChange={(e) => setP({ ...p, nome: e.target.value })} /></div>
          <div className="in" style={{ flex: '0 0 148px' }}><input className="in-campo-texto tab-num" aria-label="Telefone" placeholder="(31) 90000-0000" inputMode="tel" value={p.telefone || ''} onChange={(e) => setP({ ...p, telefone: e.target.value.replace(/[^\d()\s-]/g, '') })} /></div>
          <div className={`in${tentou && p.email?.trim() && !emailValido(p.email) ? ' er' : ''}`} style={{ flex: '1 1 0', minWidth: 0 }}><input className="in-campo-texto" aria-label="E-mail" placeholder="nome@empresa.com.br" inputMode="email" value={p.email || ''} onChange={(e) => setP({ ...p, email: e.target.value })} /></div>
        </div>
        {tentou && falta ? <span className="hl er" role="alert"><Icone de={CircleX} t={14} />{falta}</span> : null}
      </div>
      <span className="yx">
        <button type="button" className="bt g io sm" aria-label="Confirmar a pessoa" onClick={ok}><Icone de={Check} /></button>
        <button type="button" className="bt g io sm" aria-label="Desistir da pessoa" onClick={aoCancelar}><Icone de={X} /></button>
      </span>
    </div>
  );
}

export function ModalLista({ aberto, n, lista, inicial, aoFechar, aoSalvar }) {
  const pessoasDe = (ids) => ids.map((id) => { const p = pessoaDoContato(id); return { ...p, chave: id }; });
  const comeco = () => (lista
    ? { nome: lista.nome, pessoas: lista.pessoas ? lista.pessoas : pessoasDe(lista.pessoas_identificadas || []) }
    : inicial ? { nome: inicial.nome, pessoas: pessoasDe(inicial.pessoas) } : { nome: '', pessoas: [] });
  const [editando, setEditando] = useState(null); // 'nova' ou o índice
  const [carregando, setCarregando] = useState(false);
  const f = useFormulario(comeco, aberto, n, () => { setEditando(null); setCarregando(false); });
  const { v, setV } = f;
  const corpo = useRef(null);
  useFocoAoAbrir(corpo, aberto);
  // as pessoas que o mock não identifica continuam na lista (só as contagens do mock, regra 7)
  const ocultas = lista && !lista.pessoas ? Math.max(0, lista.contagem.pessoas - (lista.pessoas_identificadas || []).length) : 0;
  const total = v.pessoas.length + ocultas;
  const bloqueio = !v.nome.trim() ? 'Dê um nome à lista' : total === 0 ? 'Adicione ao menos uma pessoa' : editando != null ? 'Confirme a pessoa' : null;
  const salva = async () => {
    setCarregando(true); await esperaCurta(); setCarregando(false);
    const comEmail = v.pessoas.filter((p) => p.email).length;
    aoSalvar({
      ...(lista || { id: `lista-${n}-${v.nome.trim().toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-')}`, usada_em_areas: 0, pessoas_identificadas: [] }),
      nome: v.nome.trim(), pessoas: v.pessoas,
      contagem: lista && !lista.pessoas
        ? { ...lista.contagem, pessoas: total, email: lista.contagem.email - (lista.pessoas_identificadas || []).filter((id) => pessoaDoContato(id).email).length + comEmail }
        : { pessoas: total, whatsapp_com_optin: null, email: comEmail },
    });
  };
  const confirma = (p) => {
    setV((o) => {
      const pessoas = [...o.pessoas];
      const nova = { ...p, optin: p.optin ?? (p.telefone ? 'pendente' : null), chave: p.chave || `nova-${pessoas.length}-${p.nome}` };
      if (editando === 'nova') pessoas.push(nova); else pessoas[editando] = nova;
      return { ...o, pessoas };
    });
    setEditando(null);
  };
  return (
    <ModalDeFormulario aberto={aberto} aoFechar={aoFechar} sujo={f.sujo} titulo={lista ? lista.nome : 'Nova lista de destinatários'} subtitulo="Quem recebe junto o mesmo alerta" refCorpo={corpo}
      rodape={(tenta) => <Rodape tenta={tenta} bloqueio={bloqueio} rotulo={lista ? 'Salvar' : 'Criar lista'} carregando={carregando} aoSalvar={salva} />}>
      <CampoTexto rotulo="Nome da lista" obrigatorio ajuda="Aparece no escalonamento das áreas e no histórico de envios." valor={v.nome} aoMudar={(t) => setV((o) => ({ ...o, nome: t }))} maxLength={60} />
      <span className="ysh">Pessoas<small>{numero(total)}</small><span className="sp" />
        <button type="button" className="bt s sm lead nar" onClick={() => setEditando('nova')} aria-disabled={editando != null || undefined}><Icone de={Plus} />Adicionar pessoa</button>
      </span>
      {v.pessoas.length || editando === 'nova' ? (
        <div className="yds">
          {v.pessoas.map((p, i) => (editando === i
            ? <LinhaDeCadastro key={p.chave} pessoa={p} aoConfirmar={confirma} aoCancelar={() => setEditando(null)} />
            : (
              <div className="ydr" key={p.chave}>
                <span className="av">{iniciais(p.nome)}</span>
                <span className="yat"><span>{p.nome}</span><small>{contatoDaPessoa(p)}</small></span>
                {tagDaPessoa(p)}
                <span className="yx">
                  <button type="button" className="bt g io sm" aria-label={`Editar ${p.nome}`} onClick={() => setEditando(i)}><Icone de={Pencil} /></button>
                  <button type="button" className="bt g io sm" aria-label={`Remover ${p.nome}`} onClick={() => setV((o) => ({ ...o, pessoas: o.pessoas.filter((_, j) => j !== i) }))}><Icone de={Trash2} /></button>
                </span>
              </div>
            )))}
          {editando === 'nova' ? <LinhaDeCadastro key="nova" aoConfirmar={confirma} aoCancelar={() => setEditando(null)} /> : null}
        </div>
      ) : null}
      <span className="hl">O WhatsApp só chega depois do opt-in, que sai sozinho pra número novo; até lá, a pessoa recebe por e-mail. Criada, a lista entra nas áreas pelo escalonamento, no passo 3 da Nova área.</span>
    </ModalDeFormulario>
  );
}

// ================================================================ Editar identidade e acesso (T04-11)
// a lista de escolha múltipla das UOs, que escreve os nomes como a tabela (o campo do design system escreve `2 selecionados`)
function CampoUos({ valor, aoMudar, erro }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  const ops = BASE.uos.map((u) => ({ valor: u.id, rotulo: u.nome }));
  const txt = valor.length ? juntaE(BASE.uos.filter((u) => valor.includes(u.id)).map((u) => u.nome)) : null;
  return (
    <Campo rotulo="UOs no app" obrigatorio ajuda="O funcionário só vê rotas das unidades organizacionais em que tem vínculo." erro={erro}>
      <div ref={ref} className={`in in-campo${aberto ? ' fc' : ''}${erro ? ' er' : ''}`}>
        <button type="button" className="in-rot" aria-haspopup="listbox" aria-expanded={aberto} onClick={() => setAberto((x) => !x)}>
          {txt ? <span>{txt}</span> : <span className="pl">Escolha</span>}
        </button>
        <Icone de={ChevronDown} />
      </div>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop" largura={Math.max(ref.current?.offsetWidth || 280, 280)} rotulo="UOs no app">
        <Opcoes titulo={null} tipo="multipla" opcoes={ops} valor={valor} aoMudar={aoMudar} aoFechar={() => setAberto(false)} />
      </Ancorado>
    </Campo>
  );
}
const juntaE = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);

export function ModalIdentidade({ aberto, n, identidade, aoFechar, aoSalvar }) {
  const [carregando, setCarregando] = useState(false);
  const f = useFormulario(() => ({ uos: identidade.uos_no_app, sessao: String(identidade.sessao_no_aparelho_dias) }), aberto, n, () => setCarregando(false));
  const { v, muda } = f;
  const bloqueio = !v.uos.length ? 'Marque ao menos uma unidade organizacional' : !numeroValido(v.sessao) ? 'Preencha a sessão no aparelho' : null;
  const salva = async () => { setCarregando(true); await esperaCurta(); setCarregando(false); aoSalvar({ ...identidade, uos_no_app: BASE.uos.map((u) => u.id).filter((id) => v.uos.includes(id)), sessao_no_aparelho_dias: Number(v.sessao) }); };
  return (
    <ModalDeFormulario aberto={aberto} aoFechar={aoFechar} sujo={f.sujo} titulo="Editar identidade e acesso" subtitulo="Como o app do funcionário entra na base"
      rodape={(tenta) => <Rodape tenta={tenta} bloqueio={bloqueio} rotulo="Salvar" carregando={carregando} aoSalvar={salva} />}>
      <div className="bn sb inf"><Icone de={Info} /><div className="bc"><b>Vale no próximo login de cada aparelho</b><span>Quem já entrou segue com a regra de antes até a sessão vencer.</span></div></div>
      <Grade>
        <CampoTexto rotulo="Código da empresa" valor={BASE.empresa.codigo} somenteLeitura ajuda="Fixo: cada aparelho guarda desde o primeiro login." />
        <CampoTexto rotulo="Razão social" valor={identidade.razao_social} somenteLeitura ajuda="Vem do cadastro da empresa no M2 Configurador." />
      </Grade>
      <CampoUos valor={v.uos} aoMudar={muda('uos')} />
      <Grade>
        <CampoTexto rotulo="Primeiro acesso" valor={identidade.primeiro_acesso.charAt(0).toUpperCase() + identidade.primeiro_acesso.slice(1)} somenteLeitura ajuda="É o fluxo do app: a senha padrão leva pra senha nova." />
        <CampoNumero rotulo="Sessão no aparelho" obrigatorio ajuda="Depois disso o app pede a senha de novo." valor={v.sessao} aoMudar={muda('sessao')} unidade="dias" />
      </Grade>
    </ModalDeFormulario>
  );
}

// ================================================================ A assinatura (T04-13 e o editar)
const DIAS_SEMANAIS = DIAS_DA_SEMANA.map((d) => ({ valor: d, rotulo: DIA_SEMANA_LONGO[d].charAt(0).toUpperCase() + DIA_SEMANA_LONGO[d].slice(1) }));
const DIAS_DO_MES = Array.from({ length: 28 }, (_, i) => ({ valor: i + 1, rotulo: `Dia ${i + 1}` }));
const FORMATOS = [{ valor: 'pdf', rotulo: 'PDF' }, { valor: 'excel', rotulo: 'Excel' }, { valor: 'ambos', rotulo: 'PDF e Excel' }];
const paraFormatos = (f) => (f === 'ambos' ? ['pdf', 'excel'] : [f]);
const deFormatos = (fs) => (fs.length === 2 ? 'ambos' : fs[0]);

// a lista do Adicionar destinatário: presa no botão, com busca; um e-mail digitado fora do cadastro vira o endereço avulso
function AdicionarDestinatario({ jaEstao, aoEscolher }) {
  const [aberto, setAberto] = useState(false);
  const [busca, setBusca] = useState('');
  const ref = useRef(null);
  const todos = useMemo(() => candidatosADestinatario(), []);
  const ops = todos.filter((c) => !jaEstao.includes(c.chave) && bate(`${c.nome} ${c.email}`, busca));
  const avulso = emailValido(busca) && !todos.some((c) => c.email.toLowerCase() === busca.trim().toLowerCase()) && !jaEstao.includes(`email:${busca.trim().toLowerCase()}`);
  const escolhe = (d) => { aoEscolher(d); setBusca(''); setAberto(false); };
  return (
    <>
      <button ref={ref} type="button" className="bt s sm lead nar" aria-haspopup="listbox" aria-expanded={aberto} onClick={() => setAberto((x) => !x)}><Icone de={Plus} />Adicionar destinatário</button>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop" largura={340} alinha="fim" rotulo="Adicionar destinatário">
        <div className="pb rola so-y" role="listbox" aria-label="Destinatários">
          <label className="search"><Icone de={Search} /><input type="text" placeholder="Buscar nome ou e-mail" aria-label="Buscar nome ou e-mail" value={busca} onChange={(e) => setBusca(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (avulso) escolhe({ email: busca.trim().toLowerCase() }); else if (ops[0]) escolhe(ops[0].d); } }} /></label>
          {avulso ? (
            <div role="option" aria-selected="false" tabIndex={-1} className="opt t04-opt2" onClick={() => escolhe({ email: busca.trim().toLowerCase() })}>
              <span><span className="t04-opt-nome">{busca.trim().toLowerCase()}</span><small>endereço avulso, fora do cadastro</small></span>
            </div>
          ) : null}
          {ops.map((c) => (
            <div key={c.chave} role="option" aria-selected="false" tabIndex={-1} className="opt t04-opt2" onClick={() => escolhe(c.d)}>
              <span><span className="t04-opt-nome">{c.nome}</span><small>{c.email}</small></span>
            </div>
          ))}
          {!ops.length && !avulso ? <div className="opt dis" role="presentation"><span>{busca ? `Nenhum resultado com “${busca}”. Digite o e-mail inteiro pra mandar a um endereço avulso.` : 'Todos do cadastro já estão na lista.'}</span></div> : null}
        </div>
      </Ancorado>
    </>
  );
}

function CampoDoEscopo({ campo, relatorio, valor, aoMudar }) {
  if (campo.tipo === 'numero') {
    return <CampoTexto rotulo={campo.rotulo} valor={valor ?? ''} placeholder={campo.vazio || ''} sufixo={campo.unidade} inputMode="numeric" aoMudar={(t) => aoMudar(t.replace(/\D/g, '') || null)} />;
  }
  const opcoes = opcoesDoCampo(campo, relatorio);
  if (campo.tipo === 'tipo_de_evento') {
    return <CampoEscolha rotulo={campo.rotulo} multipla todos={campo.vazio || 'Todos'} valor={valor || []} opcoes={opcoes} aoMudar={aoMudar} />;
  }
  if (campo.obrigatorio) {
    return <CampoEscolha rotulo={campo.rotulo} obrigatorio placeholder={campo.vazio || 'Escolha'} valor={valor?.[0] ?? null} opcoes={opcoes} aoMudar={(x) => aoMudar(x == null ? [] : [x])} buscaPlaceholder={`Buscar ${campo.rotulo.toLowerCase()}`} />;
  }
  const comTodos = [{ valor: TODOS, rotulo: campo.vazio || 'Todos' }, ...opcoes];
  return <CampoEscolha rotulo={campo.rotulo} todos={campo.vazio || 'Todos'} valor={valor?.[0] ?? null} opcoes={comTodos} aoMudar={(x) => aoMudar(x == null || x === TODOS ? [] : [x])} buscaPlaceholder={`Buscar ${campo.rotulo.toLowerCase()}`} />;
}

const escopoVazio = (relatorio) => Object.fromEntries(camposDoEscopo(relatorio).map((c) => [c.id, c.tipo === 'numero' ? null : []]));
export function ModalAssinatura({ aberto, n, assinatura, inicial, usuario, aoFechar, aoSalvar }) {
  const de = (a) => ({ relatorio: a.relatorio, escopo: { ...escopoVazio(a.relatorio), ...normalizaEscopo(a.escopo) }, frequencia: a.frequencia, dia: a.dia, horario: a.horario, formato: deFormatos(a.formatos), destinatarios: a.destinatarios });
  const comeco = () => (assinatura ? de(assinatura) : inicial ? de(inicial) : { relatorio: null, escopo: {}, frequencia: 'semanal', dia: 'seg', horario: '07:00', formato: 'ambos', destinatarios: [] });
  const [carregando, setCarregando] = useState(false);
  const f = useFormulario(comeco, aberto, n, () => setCarregando(false));
  const { v, setV } = f;
  const campos = v.relatorio ? camposDoEscopo(v.relatorio) : [];
  const formatosDoRel = v.relatorio ? RELATORIO[v.relatorio].formatos : ['pdf', 'excel'];
  const trocaRelatorio = (id) => setV((o) => {
    const fs = RELATORIO[id].formatos;
    const formato = paraFormatos(o.formato).every((x) => fs.includes(x)) ? o.formato : deFormatos(fs);
    return { ...o, relatorio: id, escopo: escopoVazio(id), formato };
  });
  const trocaFrequencia = (fr) => setV((o) => ({ ...o, frequencia: fr, dia: fr === 'semanal' ? (typeof o.dia === 'string' ? o.dia : 'seg') : fr === 'mensal' ? (typeof o.dia === 'number' ? o.dia : 1) : null }));
  const faltaEscopo = campos.find((c) => c.obrigatorio && !(Array.isArray(v.escopo[c.id]) ? v.escopo[c.id].length : v.escopo[c.id]));
  const bloqueio = !v.relatorio ? 'Escolha o relatório' : faltaEscopo ? `Escolha o ${faltaEscopo.rotulo.toLowerCase()}` : !v.horario ? 'Preencha o horário'
    : !v.destinatarios.length ? 'Adicione ao menos um destinatário' : null;
  const salva = async () => {
    setCarregando(true); await esperaCurta(); setCarregando(false);
    aoSalvar({
      ...(assinatura || { id: `assinatura-${v.relatorio}-${v.frequencia}-${n}`, dono: usuario, ultimo_envio: null, situacao: null, historico: null }),
      relatorio: v.relatorio, escopo: v.escopo, frequencia: v.frequencia, dia: v.dia, horario: v.horario, formatos: paraFormatos(v.formato), destinatarios: v.destinatarios,
    });
  };
  const chaves = v.destinatarios.map(chaveDoDestinatario);
  const pares = [];
  for (let i = 0; i < campos.length; i += 2) pares.push(campos.slice(i, i + 2));
  const opDia = v.frequencia === 'semanal' ? DIAS_SEMANAIS : v.frequencia === 'mensal' ? DIAS_DO_MES : [];
  return (
    <ModalDeFormulario aberto={aberto} aoFechar={aoFechar} sujo={f.sujo} titulo={assinatura ? nomeDoRelatorio(assinatura.relatorio) : 'Nova assinatura de relatório'} subtitulo="O relatório chega sozinho, por e-mail, no horário marcado" classe="t04-md-alto"
      rodape={(tenta) => <Rodape tenta={tenta} bloqueio={bloqueio} rotulo={assinatura ? 'Salvar' : 'Criar assinatura'} carregando={carregando} aoSalvar={salva} />}>
      <CampoEscolha rotulo="Relatório" obrigatorio placeholder="Escolha o relatório" ajuda="Qualquer cartão de Relatórios pode ser assinado." valor={v.relatorio}
        opcoes={RELATORIOS.map((r) => ({ valor: r.id, rotulo: r.nome }))} aoMudar={trocaRelatorio} buscaPlaceholder="Buscar relatório" />
      {campos.length ? (
        <>
          <span className="ysh">Escopo<small>os mesmos filtros do relatório</small></span>
          {pares.map((par) => (
            <Grade key={par.map((c) => c.id).join()}>
              {par.map((c) => <CampoDoEscopo key={c.id} campo={c} relatorio={v.relatorio} valor={v.escopo[c.id]} aoMudar={(x) => setV((o) => ({ ...o, escopo: { ...o.escopo, [c.id]: x } }))} />)}
            </Grade>
          ))}
        </>
      ) : null}
      <span className="ysh">Quando e como</span>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr)', gap: 'var(--space-4) var(--space-5)', alignItems: 'start' }}>
        <Campo rotulo="Frequência">
          <Alternador rotulo="Frequência" valor={v.frequencia} aoMudar={trocaFrequencia} opcoes={Object.entries(NOME_FREQUENCIA).map(([valor, rotulo]) => ({ valor, rotulo }))} />
        </Campo>
        <CampoEscolha rotulo="Dia" valor={v.frequencia === 'diario' ? null : v.dia} placeholder={MEIA} opcoes={opDia} desligado={v.frequencia === 'diario' ? 'O envio diário sai todo dia.' : null}
          aoMudar={(x) => setV((o) => ({ ...o, dia: x }))} />
        <CampoHora rotulo="Horário" valor={v.horario} aoMudar={(x) => setV((o) => ({ ...o, horario: x }))} />
      </div>
      <Grade>
        <Campo rotulo="Formato">
          <Alternador rotulo="Formato" valor={v.formato} aoMudar={(x) => setV((o) => ({ ...o, formato: x }))}
            opcoes={FORMATOS.map((o) => ({ ...o, bloqueado: paraFormatos(o.valor).every((x) => formatosDoRel.includes(x)) ? null : `Este relatório não sai em ${o.valor === 'excel' ? 'Excel' : 'PDF'}.` }))} />
        </Campo>
        {v.frequencia === 'semanal' ? <span className="hl" style={{ alignSelf: 'end', paddingBottom: 8 }}>Semanal: cada envio traz os 7 dias anteriores, com a variação contra a semana antes deles.</span> : <span />}
      </Grade>
      <span className="ysh">Destinatários<span className="rq" style={{ color: 'var(--destructive-fg)' }}>*</span>{v.destinatarios.length ? <small>{v.destinatarios.length}</small> : null}<span className="sp" />
        <AdicionarDestinatario jaEstao={chaves} aoEscolher={(d) => setV((o) => ({ ...o, destinatarios: [...o.destinatarios, d] }))} />
      </span>
      {v.destinatarios.length ? (
        <div className="yds">
          {v.destinatarios.map((d) => {
            const nome = nomeDoDestinatario(d);
            return (
              <div className="ydr" key={chaveDoDestinatario(d)}>
                <span className="av">{d.email ? <Icone de={Mail} /> : iniciais(nome.replace(/^\d+ - /, ''))}</span>
                <span className="yat"><span>{nome}</span><small>{d.email ? 'endereço avulso, fora do cadastro' : emailDoDestinatario(d)}</small></span>
                <span className="yx"><button type="button" className="bt g io sm" aria-label={`Remover ${nome}`} onClick={() => setV((o) => ({ ...o, destinatarios: o.destinatarios.filter((x) => chaveDoDestinatario(x) !== chaveDoDestinatario(d)) }))}><Icone de={X} /></button></span>
              </div>
            );
          })}
        </div>
      ) : null}
      <span className="hl">Cada pessoa só recebe o que o perfil dela pode ver. O e-mail traz o resumo no corpo e o detalhe no anexo, e todo envio fica no histórico, com falha e bloqueio visíveis.</span>
    </ModalDeFormulario>
  );
}
// o escopo do mock tem a forma de cada caso (lista, ativo como texto, `5 de 6`): no formulário, tudo vira lista
function normalizaEscopo(e) {
  const o = {};
  for (const [k, x] of Object.entries(e || {})) {
    if (Array.isArray(x)) o[k] = x;
    else if (typeof x === 'string') o[k] = [x];
    else if (x == null) o[k] = k === 'acima_de_kmh' ? null : [];
    else o[k] = x; // o `5 de 6 UOs`, que o mock não diz quais (fica como está)
  }
  return o;
}

// ================================================================ O histórico de envio (T04-14; no celular, a folha)
function SituacaoDoEnvio({ s }) {
  if (s === 'falhou') return <span className="tgx dst"><Icone de={CircleX} t={14} />{NOME_SITUACAO_HIST.falhou}</span>;
  if (s === 'bloqueado') return <span className="tgx wrn"><Icone de={Ban} t={14} />{NOME_SITUACAO_HIST.bloqueado}</span>;
  if (s === 'reenviando') return <span className="tgx inf"><Icone de={LoaderCircle} t={14} />Reenviando</span>;
  return <span className="tgx suc"><i />{NOME_SITUACAO_HIST.entregue}</span>;
}

// a folha do histórico no celular fecha também puxando a alça pra baixo (decisão 24 da matriz): a folha acompanha o dedo
// e, passado um quarto da altura dela, fecha; menos que isso, volta pro lugar
function useAlcaQueFecha(ativo, aoFechar) {
  const fecha = useRef(aoFechar);
  fecha.current = aoFechar;
  useEffect(() => {
    if (!ativo) return undefined;
    let folha = null; let alca = null; let inicio = null; let dy = 0;
    const move = (e) => { dy = Math.max(0, e.clientY - inicio); folha.style.transition = 'none'; folha.style.transform = dy ? `translateY(${dy}px)` : ''; };
    const solta = () => {
      alca.removeEventListener('pointermove', move); alca.removeEventListener('pointerup', solta); alca.removeEventListener('pointercancel', solta);
      folha.style.transition = ''; folha.style.transform = '';
      if (dy > folha.offsetHeight / 4) fecha.current?.();
      inicio = null; dy = 0;
    };
    const pega = (e) => {
      inicio = e.clientY; dy = 0;
      alca.setPointerCapture?.(e.pointerId);
      alca.addEventListener('pointermove', move); alca.addEventListener('pointerup', solta); alca.addEventListener('pointercancel', solta);
    };
    const r = requestAnimationFrame(() => {
      folha = document.querySelector('.msh.t04-folha'); alca = folha?.querySelector('.hdl');
      if (!alca) return;
      alca.style.touchAction = 'none'; alca.style.cursor = 'grab';
      alca.addEventListener('pointerdown', pega);
    });
    return () => { cancelAnimationFrame(r); alca?.removeEventListener('pointerdown', pega); };
  }, [ativo]);
}

export function Historico({ aberto, n, assinatura, celular, aoFechar, aoReenviar }) {
  const [carregando, setCarregando] = useState(false);
  useLayoutEffect(() => { if (aberto) setCarregando(false); }, [aberto, n]);
  useAlcaQueFecha(aberto && celular, aoFechar);
  if (!assinatura) return celular ? <FolhaDeBaixo aberta={false} titulo="Histórico de envio" /> : <Modal aberto={false} titulo="Histórico de envio" />;
  const linhas = linhasDoHistorico(assinatura);
  const aviso = avisoDoHistorico(assinatura);
  const naFila = assinatura.situacao === 'reenviando';
  const reenvia = async () => { setCarregando(true); await esperaCurta(); setCarregando(false); aoReenviar(assinatura); };
  const botao = (largo) => (
    <BotaoDoRodapeReenvio largo={largo} naFila={naFila} carregando={carregando} aoClicar={reenvia} />
  );
  if (celular) {
    return (
      <FolhaDeBaixo aberta={aberto} aoFechar={aoFechar} titulo="Histórico de envio" classe="t04 t04-folha" rodape={botao(true)}>
        <span className="hl">{subtituloDoHistorico(assinatura, { curto: true })}</span>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {linhas.map((l) => (
            <div key={l.quando + l.situacao} style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}><b className="tab-num" style={{ fontSize: 13, fontWeight: 600 }}>{dataHoraCurta(l.quando)}</b><SituacaoDoEnvio s={l.situacao} /></span>
              <span className="hl">{l.detalhe}</span>
            </div>
          ))}
        </div>
      </FolhaDeBaixo>
    );
  }
  const colunas = [
    { id: 'quando', rotulo: 'Quando', largura: 116, tdClasse: 'tn', celula: (l) => dataHoraCurta(l.quando) },
    { id: 'situacao', rotulo: 'Situação', largura: 120, celula: (l) => <SituacaoDoEnvio s={l.situacao} /> },
    { id: 'detalhe', rotulo: 'Detalhe', tdClasse: 'wrap', celula: (l) => l.detalhe },
  ];
  return (
    <Modal aberto={aberto} aoFechar={aoFechar} fechaNoVeu titulo={`Histórico de envio · ${nomeDoRelatorio(assinatura.relatorio)}`} subtitulo={subtituloDoHistorico(assinatura)} tamanho="md" classe="t04 t04-md t04-md-alto"
      rodape={<><span className="sp" /><button type="button" className="bt s" onClick={aoFechar}>Fechar</button>{botao(false)}</>}>
      {aviso ? <div className="bn dst"><Icone de={CircleAlert} /><span className="bc"><b>{aviso.titulo}</b><span>{aviso.texto}</span></span></div> : null}
      <Tabela colunas={colunas} linhas={linhas} paginar={false} fixo={false} alta rotulo="Envios" idDaLinha={(l) => l.quando + l.situacao} />
      <span className="hl">{`Envio que falha é repetido ${TENTATIVAS === 3 ? 'três' : TENTATIVAS} vezes, com ${INTERVALO_MIN} min entre as tentativas. Reenviar agora gera o relatório de novo, com o escopo da assinatura.`}</span>
    </Modal>
  );
}
function BotaoDoRodapeReenvio({ largo, naFila, carregando, aoClicar }) {
  const dica = useDica(naFila ? 'O reenvio já está na fila.' : '');
  return (
    <button type="button" className={`bt p lead${largo ? ' mbt' : ''}${naFila ? ' ds' : ''}${carregando ? ' ld' : ''}`} style={largo ? { flex: 1 } : undefined}
      aria-disabled={naFila || carregando ? 'true' : undefined} aria-busy={carregando || undefined} onClick={() => { if (!naFila && !carregando) aoClicar(); }} {...(naFila ? dica : {})}>
      <Icone de={carregando ? LoaderCircle : RefreshCw} className={carregando ? 'spin' : ''} />Reenviar agora
    </button>
  );
}

