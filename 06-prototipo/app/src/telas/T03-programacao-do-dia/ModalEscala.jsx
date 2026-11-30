// A escala no modal md da folha 09 (T03-03, T03-04, T03-08):
// - a que ainda não começou edita: Início (o fim e os locais andam junto), Veículo (só o tipo previsto, com a situação de
//   cada um no horário, R6), o bloco Custo previsto quando o veículo é de outra linha de Parâmetros (R8, D-18), Motorista
//   e Auxiliar com o conflito no campo (R4) e a Observação. Salvar escala só libera sem conflito e com os obrigatórios;
//   publicado o dia, salvar já vai pro aparelho (R5). Com alteração, o X, o Cancelar e o Esc perguntam antes (C-53);
// - a que já saiu é só leitura (R5, D-20): o status em cima, o aviso de execução e o Ver viagem (C-61);
// - no celular é consulta (C-27): a tela cheia só de leitura, com o conflito e a linha do que fica no computador.
import { useEffect, useMemo, useState } from 'react';
import { CircleAlert, CircleX, Info, LoaderCircle, Monitor } from 'lucide-react';
import { Modal, SairSemSalvar } from '../../ds/Camadas.jsx';
import { CampoTexto } from '../../ds/Campos.jsx';
import Icone from '../../ds/Icone.jsx';
import { ROTAS } from '../../dados/mock.js';
import { dataCurta, faixa as fFaixa, dinheiro } from '../../dados/formatos.js';
import { esperaDeGerar } from '../../simulacao/baixar.js';
import {
  STATUS, statusDaEscala, jaSaiu, emExecucao, saidaDaEscala, diaDaEscala, textoAtivo, textoPessoa, ativoEmBlocos, duracaoMin, somaHora,
  choqueNoCampo, veiculosDoTipo, rodapeDosVeiculos, linhaDoAtivo, linhaOriginal, custoPelaLinha, contaDoCusto, diferenca,
  MOTORISTAS, AUXILIARES, PROG_FORM,
} from './dados.js';
import { Escolha, CampoHora, Leitura, Duas } from './pecas/Campos.jsx';
import { useFocoAoAbrir, SAIR_SEM_SALVAR } from './pecas/foco.js';

const iguais = (a, b) => ['inicio', 'veiculo', 'motorista', 'auxiliar', 'observacao'].every((k) => (a[k] || null) === (b[k] || null));
const doEscala = (e) => ({ inicio: e.inicio, fim: e.fim, veiculo: e.veiculo, motorista: e.motorista, auxiliar: e.auxiliar, observacao: e.observacao });

export function Status({ escala }) {
  const s = STATUS[statusDaEscala(escala)];
  return <span className="sts"><i style={s.cor ? { background: s.cor } : undefined} className={s.cor ? undefined : 't03-anel'} />{s.rotulo}</span>;
}

// a pessoa em dois blocos, que só quebram entre eles (P4): "20418 -" e "Anderson Ribeiro"
export function PessoaBlocos({ mat }) {
  if (!mat) return null;
  const t = textoPessoa(mat);
  const i = t.indexOf(' - ');
  return <><span className="seg">{t.slice(0, i + 2)}</span> <span className="seg">{t.slice(i + 3)}</span></>;
}
function AtivoBlocos({ cod }) {
  const [a, b] = ativoEmBlocos(cod);
  return <><span className="seg">{a}</span> <span className="seg">{b}</span></>;
}

// o Salvar e o Criar carregam no lugar do texto, sem mudar de largura (folha 07, Botão · Carregando)
export function BotaoAcao({ rotulo, bloqueio, carregando, aoClicar, icone, dica }) {
  return (
    <button type="button" className={`bt p${icone ? ' lead' : ''}${bloqueio ? ' ds' : ''}${carregando && !icone ? ' ld ctr' : carregando ? ' ld' : ''}`}
      aria-disabled={bloqueio || carregando ? 'true' : undefined} aria-busy={carregando || undefined} title={dica || undefined}
      onClick={() => { if (!bloqueio && !carregando) aoClicar(); }}>
      {icone ? (carregando ? <Icone de={LoaderCircle} className="spin" /> : <Icone de={icone} />) : null}
      {icone ? rotulo : <span className="lbl">{rotulo}</span>}
      {!icone && carregando ? <Icone de={LoaderCircle} className="spin" /> : null}
    </button>
  );
}

function BlocoCusto({ escala, linhaNova, codNovo }) {
  const lo = linhaOriginal(escala);
  const original = escala.custo_previsto?.original ?? custoPelaLinha(escala, lo);
  const novo = custoPelaLinha(escala, linhaNova);
  const d = Math.round((novo - original) * 100) / 100;
  return (
    <div className="f" style={{ width: '100%' }}>
      <span className="fh">Custo previsto</span>
      <div className="t03-custos">
        <div className="t03-custo">
          <span className="hl">Original</span>
          <span className="t03-custo-v"><b className="tab-num">{dinheiro(original)}</b></span>
          <span className="hl tab-num">{lo ? contaDoCusto(escala, lo) : ''}</span>
        </div>
        <div className="t03-custo novo">
          <span className="hl">{`Com o ${codNovo}`}</span>
          <span className="t03-custo-v"><b className="tab-num">{dinheiro(novo)}</b><span className={`hl tab-num ${d > 0 ? 't03-sobe' : 't03-desce'}`}>{diferenca(d)}</span></span>
          <span className="hl tab-num">{contaDoCusto(escala, linhaNova)}</span>
        </div>
      </div>
      <span className="hl">O original fica guardado: a linha da escala mostra os dois, e a troca vai pro Log.</span>
    </div>
  );
}

// o formulário nasce da escala (ou do quadro, pelo ?ref=) e se refaz a cada abrir
function formInicial(alvo, escala) {
  if (!alvo || !escala) return null;
  const f = alvo.form && PROG_FORM[alvo.form] ? { ...doEscala(escala), ...PROG_FORM[alvo.form] } : doEscala(escala);
  f.fim = somaHora(f.inicio, duracaoMin(escala));
  return f;
}

export default function ModalEscala({ alvo, escala, escalasDoDia, celular, aoFechar, aoSalvar, aoVerViagem }) {
  const aberto = !!(alvo && escala);
  // a última escala aberta fica montada enquanto o modal sai (movimento.md, No código, 4)
  const [mem, setMem] = useState(() => (aberto ? { alvo, escala, escalasDoDia } : null));
  const [form, setForm] = useState(() => formInicial(alvo, escala));
  const [sair, setSair] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const chave = aberto ? `${alvo.id}|${alvo.form || ''}|${alvo.campo || ''}|${alvo.n || 0}` : null;
  useEffect(() => {
    if (!aberto) { setSair(false); setSalvando(false); return; }
    setForm(formInicial(alvo, escala));
  }, [chave]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (aberto) setMem({ alvo, escala, escalasDoDia }); }, [aberto, alvo, escala, escalasDoDia]);
  useFocoAoAbrir(aberto, '.md.t03-escala');
  useFocoAoAbrir(sair, SAIR_SEM_SALVAR);
  const e = aberto ? escala : mem?.escala;
  const doDia = aberto ? escalasDoDia : mem?.escalasDoDia || [];
  const outras = useMemo(() => (e ? doDia.filter((x) => x.id !== e.id) : []), [e, doDia]);
  const rota = e ? ROTAS[e.rota] : null;
  const leitura = e ? (celular || jaSaiu(e)) : true;
  const fechar = () => { setSair(false); aoFechar(); };
  const p = !e || !rota ? { titulo: '', corpo: null } : leitura ? propsDeLeitura() : form ? propsDeEdicao() : { titulo: '', corpo: null };
  return (
    <>
      <Modal aberto={aberto} aoFechar={p.aoFechar || fechar} titulo={p.titulo} subtitulo={p.subtitulo} tamanho="md" classe={p.classe || 't03-escala'} rodape={p.rodape}>
        {p.corpo}
      </Modal>
      <SairSemSalvar aberto={sair} aoContinuar={() => setSair(false)} aoSair={fechar} />
    </>
  );

  // ---------- só de leitura: a que já saiu (R5) e o celular (C-27) ----------
  function propsDeLeitura() {
    const dia = diaDaEscala(e);
    const saiu = jaSaiu(e);
    const choque = choqueNoCampo(e, 'motorista', outras, e.id);
    const aviso = emExecucao(e) ? (
      <div className="bn sb inf">
        <Icone de={Info} />
        <div className="bc"><b>{`Escala em execução desde ${saidaDaEscala(e)}`}</b><span>A troca de veículo, funcionário ou auxiliar agora é pelo app do funcionário: vale na hora e fica no Log da viagem.</span></div>
      </div>
    ) : null;
    const rodape = (
      <>
        <span className="sp" />
        <button type="button" className="bt s" onClick={fechar}>Fechar</button>
        {saiu && e.viagem ? <button type="button" className="bt p" onClick={() => aoVerViagem(e)}>Ver viagem</button> : null}
      </>
    );
    if (celular) {
      return {
        titulo: `Escala ${e.rota}`, classe: 't03-escala', rodape,
        subtitulo: <>{`${rota.nome} · ${dataCurta(dia)} · `}<span className="seg">{fFaixa(e.inicio, e.fim)}</span><span className="t03-sts-fs"><Status escala={e} /></span></>,
        corpo: saiu ? (
          <>
            {aviso}
            <Duas><Leitura rotulo="Início">{e.inicio}</Leitura><Leitura rotulo="Fim previsto">{e.fim}</Leitura></Duas>
            <Leitura rotulo="Veículo">{e.veiculo ? <AtivoBlocos cod={e.veiculo} /> : <span className="ydf">sem veículo</span>}</Leitura>
            <Duas><Leitura rotulo="Funcionário"><PessoaBlocos mat={e.motorista} /></Leitura><Leitura rotulo="Auxiliar">{e.auxiliar ? <PessoaBlocos mat={e.auxiliar} /> : 'sem auxiliar'}</Leitura></Duas>
          </>
        ) : (
          <>
            <Leitura rotulo="Início" ajuda={`Fim previsto ${e.fim}.`}>{e.inicio}</Leitura>
            <Leitura rotulo="Veículo">{e.veiculo ? <AtivoBlocos cod={e.veiculo} /> : <span className="ydf">sem veículo</span>}</Leitura>
            <div className="t03-pilha">
              <Leitura rotulo="Funcionário">{e.motorista ? <PessoaBlocos mat={e.motorista} /> : <span className="ydf">sem funcionário</span>}</Leitura>
              {choque ? <span className="t03-ferr" role="alert"><Icone de={CircleX} t={14} />{choque}</span> : null}
            </div>
            <Leitura rotulo="Auxiliar">{e.auxiliar ? <PessoaBlocos mat={e.auxiliar} /> : 'sem auxiliar'}</Leitura>
            <span className="dsk"><Icone de={Monitor} /><span>Trocar o veículo ou a equipe fica no computador.</span></span>
          </>
        ),
      };
    }
    return {
      titulo: `Escala ${e.rota}`, subtitulo: `${rota.nome} · ${dataCurta(dia)} · ${fFaixa(e.inicio, e.fim)}`, classe: 't03-escala t03-escala-leitura', rodape,
      corpo: (
        <>
          <span className="t03-sts-cab"><Status escala={e} /></span>
          {aviso}
          <Duas><Leitura rotulo="Início">{e.inicio}</Leitura><Leitura rotulo="Fim previsto">{e.fim}</Leitura></Duas>
          <Leitura rotulo="Veículo">{e.veiculo ? textoAtivo(e.veiculo) : <span className="ydf">sem veículo</span>}</Leitura>
          <Duas><Leitura rotulo="Funcionário">{textoPessoa(e.motorista)}</Leitura><Leitura rotulo="Auxiliar">{e.auxiliar ? textoPessoa(e.auxiliar) : 'sem auxiliar'}</Leitura></Duas>
        </>
      ),
    };
  }

  // ---------- editável: a que ainda não começou ----------
  function propsDeEdicao() {
    const dia = diaDaEscala(e);
    const alterado = !iguais(form, doEscala(e));
    const pedeFechar = () => { if (alterado && !salvando) setSair(true); else fechar(); };
    const muda = (k) => (v) => setForm((f) => {
      const n = { ...f, [k]: v };
      if (k === 'inicio') n.fim = somaHora(v, duracaoMin(e));
      return n;
    });
    const choqueVeiculo = choqueNoCampo(form, 'veiculo', outras, e.id);
    const choqueMotorista = choqueNoCampo(form, 'motorista', outras, e.id);
    const choqueAuxiliar = choqueNoCampo(form, 'auxiliar', outras, e.id);
    const falta = [!form.veiculo ? 'o veículo' : null, !form.motorista ? 'o funcionário' : null].filter(Boolean);
    const bloqueio = choqueVeiculo || choqueMotorista || choqueAuxiliar ? 'Resolva o conflito de horário'
      : falta.length ? `Escolha ${falta.join(' e ')}` : null;
    const veiculos = veiculosDoTipo(rota.modelo, form, outras, e.id);
    const opVeiculos = veiculos.map((v) => ({ valor: v.cod, rotulo: textoAtivo(v.cod), detalhe: v.texto, desligada: v.ocupado && v.cod !== form.veiculo, busca: v.cod }));
    const lo = linhaOriginal(e);
    const ln = form.veiculo ? linhaDoAtivo(form.veiculo) : null;
    const outraLinha = ln && lo && ln.id !== lo.id;
    const salva = async () => {
      if (bloqueio || salvando) return;
      setSalvando(true);
      await esperaDeGerar();
      const custo = { ...e.custo_previsto, ajustado: outraLinha ? custoPelaLinha(e, ln) : null };
      aoSalvar(e.id, { inicio: form.inicio, fim: form.fim, veiculo: form.veiculo, motorista: form.motorista, auxiliar: form.auxiliar || null, observacao: form.observacao || null, custo_previsto: custo });
      setSalvando(false);
    };
    return {
      titulo: `Escala ${e.rota}`, subtitulo: `${rota.nome} · ${dataCurta(dia)} · ${fFaixa(e.inicio, e.fim)}`, classe: 't03-escala', aoFechar: pedeFechar,
      rodape: (
        <>
          <span className="hl">* obrigatório</span>
          <span className="sp" />
          {bloqueio ? <span className="blk"><Icone de={CircleAlert} t={14} />{bloqueio}</span> : null}
          <button type="button" className="bt s" onClick={pedeFechar}>Cancelar</button>
          <BotaoAcao rotulo="Salvar escala" bloqueio={bloqueio} carregando={salvando} aoClicar={salva} />
        </>
      ),
      corpo: (
        <>
          <CampoHora rotulo="Início" obrigatorio valor={form.inicio} aoMudar={muda('inicio')}
            ajuda={`Fim previsto ${form.fim} · os horários dos ${e.qtd_locais} locais andam junto.`} />
          <Escolha key={`v-${chave}`} rotulo="Veículo" obrigatorio valor={form.veiculo} aoMudar={muda('veiculo')} opcoes={opVeiculos} duasLinhas
            placeholder="Escolha o veículo" erro={choqueVeiculo} ajuda={`Só aparecem ativos ${rota.modelo}, o tipo previsto na rota.`}
            rodape={rodapeDosVeiculos(veiculos, rota.modelo, form.inicio)} abertoInicial={alvo?.campo === 'veiculo'} />
          {outraLinha ? <BlocoCusto escala={e} linhaNova={ln} codNovo={form.veiculo} /> : null}
          <Duas>
            <Escolha key={`m-${chave}`} rotulo="Funcionário" obrigatorio valor={form.motorista} aoMudar={muda('motorista')} placeholder="Escolha o funcionário"
              opcoes={MOTORISTAS.map((m) => ({ valor: m, rotulo: textoPessoa(m) }))} erro={choqueMotorista} abertoInicial={alvo?.campo === 'motorista'}
              rodape={(n, b) => (b ? `${n} de ${MOTORISTAS.length} funcionários` : `${MOTORISTAS.length} funcionários`)}
              semResultado={(b) => `Nenhum funcionário com “${b}”. Confira a matrícula ou o nome.`} />
            <Escolha key={`a-${chave}`} rotulo="Auxiliar" valor={form.auxiliar || null} aoMudar={muda('auxiliar')} placeholder="Sem auxiliar"
              opcoes={[{ valor: null, rotulo: 'Sem auxiliar' }, ...AUXILIARES.map((m) => ({ valor: m, rotulo: textoPessoa(m) }))]} erro={choqueAuxiliar}
              rodape={`${AUXILIARES.length} auxiliares`} />
          </Duas>
          <CampoTexto rotulo="Observação" placeholder="Motivo da troca, se houver" valor={form.observacao || ''} aoMudar={muda('observacao')} />
        </>
      ),
    };
  }
}
