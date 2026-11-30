// T03-05 · Nova escala avulsa: o modal md da folha 09, uma operação extra pra uma rota numa data, que entra na programação
// do dia. Rota, Data, Início, Veículo e Motorista são obrigatórios; o fim sai do início e da duração da rota. A lista do
// Veículo só traz o tipo previsto na rota, com a situação de cada um no início escolhido (R6); o Motorista segue o conflito
// (R4). Criar escala só libera com os obrigatórios, com o porquê ao lado (P7); criada, carrega e fecha, e a lista fica como
// estava, porque a avulsa ainda não tem id no mock (aviso 18 do divergencias.md). O formulário de criar nasce vazio;
// o ?ref=T03-05 abre como o quadro, com a lista do Veículo aberta.
import { useEffect, useState } from 'react';
import { CircleAlert } from 'lucide-react';
import { Modal, SairSemSalvar } from '../../ds/Camadas.jsx';
import { CampoTexto } from '../../ds/Campos.jsx';
import Icone from '../../ds/Icone.jsx';
import { ROTAS } from '../../dados/mock.js';
import { esperaDeGerar } from '../../simulacao/baixar.js';
import {
  PROG, textoAtivo, textoPessoa, textoRota, duracaoMin, somaHora, choqueNoCampo, veiculosDoTipo, rodapeDosVeiculos,
  MOTORISTAS, AUXILIARES, ROTAS_ATIVAS,
} from './dados.js';
import { Escolha, CampoHora, CampoDia, Duas } from './pecas/Campos.jsx';
import { BotaoAcao } from './ModalEscala.jsx';
import { useFocoAoAbrir, SAIR_SEM_SALVAR } from './pecas/foco.js';

const VAZIO = { rota: null, data: null, inicio: null, veiculo: null, motorista: null, auxiliar: null, observacao: null };
const juntaE = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);

// o formulário de criar nasce vazio, com a data da tela; o ?ref=T03-05 nasce como o quadro
const formInicial = (alvo, diaDaTela) => (alvo?.doQuadro ? { ...VAZIO, ...PROG.escala_avulsa.formulario } : { ...VAZIO, data: diaDaTela });

export default function ModalAvulsa({ alvo, diaDaTela, escalasDe, aoFechar }) {
  const aberto = !!alvo;
  const [form, setForm] = useState(() => formInicial(alvo, diaDaTela));
  const [inicial, setInicial] = useState(() => ({ ...VAZIO, data: diaDaTela }));
  const [sair, setSair] = useState(false);
  const [criando, setCriando] = useState(false);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!aberto) { setSair(false); setCriando(false); return; }
    setInicial({ ...VAZIO, data: diaDaTela });
    setForm(formInicial(alvo, diaDaTela));
    setN((x) => x + 1);
  }, [aberto]); // eslint-disable-line react-hooks/exhaustive-deps

  useFocoAoAbrir(aberto, '.md.t03-avulsa');
  useFocoAoAbrir(sair, SAIR_SEM_SALVAR);
  const rota = form.rota ? ROTAS[form.rota] : null;
  const fim = rota && form.inicio ? somaHora(form.inicio, duracaoMin(rota)) : null;
  const faixa = { inicio: form.inicio, fim };
  const escalas = form.data ? escalasDe(form.data) : [];
  const muda = (k) => (v) => setForm((f) => ({ ...f, [k]: v, ...(k === 'rota' && v !== f.rota ? { veiculo: null } : null) }));
  const alterado = ['rota', 'data', 'inicio', 'veiculo', 'motorista', 'auxiliar', 'observacao'].some((k) => (form[k] || null) !== (inicial[k] || null));
  const pedeFechar = () => { if (alterado && !criando) setSair(true); else { setSair(false); aoFechar(); } };
  const prontoPraHorario = rota && form.inicio;
  const veiculos = prontoPraHorario ? veiculosDoTipo(rota.modelo, faixa, escalas, null) : [];
  const choqueMotorista = prontoPraHorario ? choqueNoCampo({ ...faixa, motorista: form.motorista }, 'motorista', escalas, null) : null;
  const choqueAuxiliar = prontoPraHorario ? choqueNoCampo({ ...faixa, auxiliar: form.auxiliar }, 'auxiliar', escalas, null) : null;
  const falta = [['rota', 'a rota'], ['data', 'a data'], ['inicio', 'o início'], ['veiculo', 'o veículo'], ['motorista', 'o funcionário']].filter(([k]) => !form[k]).map(([, t]) => t);
  const bloqueio = choqueMotorista || choqueAuxiliar ? 'Resolva o conflito de horário' : falta.length ? `Escolha ${juntaE(falta)}` : null;
  const cria = async () => {
    if (bloqueio || criando) return;
    setCriando(true);
    await esperaDeGerar();
    setCriando(false);
    aoFechar();
  };
  return (
    <>
      <Modal aberto={aberto} aoFechar={pedeFechar} titulo="Nova escala avulsa" subtitulo="Operação extra pra uma rota numa data · entra na programação do dia"
        tamanho="md" classe="t03-avulsa"
        rodape={(
          <>
            <span className="hl">* obrigatório</span>
            <span className="sp" />
            {bloqueio ? <span className="blk"><Icone de={CircleAlert} t={14} />{bloqueio}</span> : null}
            <button type="button" className="bt s" onClick={pedeFechar}>Cancelar</button>
            <BotaoAcao rotulo="Criar escala" bloqueio={bloqueio} carregando={criando} aoClicar={cria} />
          </>
        )}>
        <Escolha key={`r-${n}`} rotulo="Rota" obrigatorio valor={form.rota} aoMudar={muda('rota')} placeholder="Escolha a rota"
          opcoes={ROTAS_ATIVAS.map((c) => ({ valor: c, rotulo: textoRota(c) }))} rodape={`${ROTAS_ATIVAS.length} rotas ativas`} />
        <Duas>
          <CampoDia rotulo="Data" obrigatorio valor={form.data} aoMudar={muda('data')} />
          <CampoHora rotulo="Início" obrigatorio valor={form.inicio} aoMudar={muda('inicio')}
            ajuda={fim ? `Fim previsto ${fim} · os ${rota.qtd_locais} locais andam junto.` : null} />
        </Duas>
        <Escolha key={`v-${n}`} rotulo="Veículo" obrigatorio valor={form.veiculo} aoMudar={muda('veiculo')} duasLinhas placeholder="Escolha o veículo"
          opcoes={veiculos.map((v) => ({ valor: v.cod, rotulo: textoAtivo(v.cod), detalhe: v.texto, desligada: v.ocupado }))}
          ajuda={rota ? `Só aparecem ativos ${rota.modelo}, o tipo previsto na rota.` : null}
          desligado={!rota ? 'Escolha a rota primeiro' : !form.inicio ? 'Escolha o início primeiro' : null}
          rodape={prontoPraHorario ? rodapeDosVeiculos(veiculos, rota.modelo, form.inicio) : null} abertoInicial={!!alvo?.veiculoAberto} />
        <Duas>
          <Escolha key={`m-${n}`} rotulo="Funcionário" obrigatorio valor={form.motorista} aoMudar={muda('motorista')} placeholder="Escolha o funcionário"
            opcoes={MOTORISTAS.map((m) => ({ valor: m, rotulo: textoPessoa(m) }))} erro={choqueMotorista}
            rodape={(k, b) => (b ? `${k} de ${MOTORISTAS.length} funcionários` : `${MOTORISTAS.length} funcionários`)}
            semResultado={(b) => `Nenhum funcionário com “${b}”. Confira a matrícula ou o nome.`} />
          <Escolha key={`a-${n}`} rotulo="Auxiliar" valor={form.auxiliar || null} aoMudar={muda('auxiliar')} placeholder="Sem auxiliar" erro={choqueAuxiliar}
            opcoes={[{ valor: null, rotulo: 'Sem auxiliar' }, ...AUXILIARES.map((m) => ({ valor: m, rotulo: textoPessoa(m) }))]} rodape={`${AUXILIARES.length} auxiliares`} />
        </Duas>
        <CampoTexto rotulo="Observação" placeholder="Motivo da escala extra" valor={form.observacao || ''} aoMudar={muda('observacao')} />
      </Modal>
      <SairSemSalvar aberto={sair} aoContinuar={() => setSair(false)} aoSair={() => { setSair(false); aoFechar(); }} />
    </>
  );
}
