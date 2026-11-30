// Os locais salvos da UO (R11, R12, C-164, C-165): o Gerenciar locais salvos abre o modal da 09, de 1120, com o aviso de
// dado pessoal e a tabela da 10; o ⋯ de cada local edita (os campos da 08) e tira (com o Desfazer); o Importar locais troca
// o modal pelo da importação (720), com o envio de arquivo da 08 e o Baixar modelo, e o Validar mostra a validação da folha
// 14. Um modal por vez: a lista, a edição e a importação se trocam, sem empilhar. Sem a permissão de tripulações, o
// endereço da residência fica mascarado e o Importar sai do rodapé (T07-13). Tudo vale na tela e volta ao mock ao sair (P-05).
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import readXlsxFile from 'read-excel-file';
import { Ellipsis, Lock, Upload, Download, CircleAlert, CircleX, Pencil, Trash2, FileSpreadsheet, Check, LoaderCircle } from 'lucide-react';
import { Modal, SairSemSalvar } from '../../ds/Camadas.jsx';
import Ancorado from '../../ds/Ancorado.jsx';
import Icone from '../../ds/Icone.jsx';
import { useDica } from '../../ds/Dica.jsx';
import Tabela from '../../ds/Tabela.jsx';
import { CampoTexto, CampoEscolha, Campo, Alternador } from '../../ds/Campos.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { MOCK, PESSOAS } from '../../dados/mock.js';
import { normaliza, conta, numero, NB } from '../../dados/formatos.js';
import { baixa, esperaDeGerar } from '../../simulacao/baixar.js';
import { LOCAIS, TIPOS, STATUS, CLASSE_DO_TIPO, nomeDaUo, nomeDaPessoa, rodapeDosLocais, textoDoRaio, RAIO } from './dados.js';

const LIMITE = LOCAIS.importacao.tamanho_maximo_mb * 1024 * 1024;
const MODELO = 'locais-salvos_modelo.xlsx';
const SO_COM = 'só com a permissão de tripulações';
const ehResidencia = (l) => TIPOS[l.tipo]?.dado_pessoal;

// ---------- a lista ----------
function MenuDoLocal({ l, podeMexer, aoEditar, aoExcluir }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  const dE = useDica(podeMexer ? '' : SO_COM);
  const dX = useDica(podeMexer ? '' : SO_COM);
  return (
    <>
      <button ref={ref} type="button" className="bt g io sm" aria-label={`Mais ações de ${l.nome}`} aria-haspopup="menu" aria-expanded={aberto} onClick={() => setAberto((v) => !v)}>
        <Icone de={Ellipsis} />
      </button>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="mn" role="menu" alinha="fim" rotulo={`Ações de ${l.nome}`}>
        <button type="button" role="menuitem" className={`mi${podeMexer ? '' : ' ds'}`} aria-disabled={podeMexer ? undefined : 'true'}
          onClick={() => { if (!podeMexer) return; setAberto(false); aoEditar(l); }} {...dE}><Icone de={Pencil} />Editar</button>
        <button type="button" role="menuitem" className={`mi dng${podeMexer ? '' : ' ds'}`} aria-disabled={podeMexer ? undefined : 'true'}
          onClick={() => { if (!podeMexer) return; setAberto(false); aoExcluir(l); }} {...dX}><Icone de={Trash2} />Excluir</button>
      </Ancorado>
    </>
  );
}

function colunas({ comPermissao, quebra, aoEditar, aoExcluir }) {
  return [
    { id: 'local', rotulo: 'Local', celula: (l) => <b>{l.nome}</b> },
    { id: 'tipo', rotulo: 'Tipo', largura: 188, celula: (l) => <span className={`tgx ${CLASSE_DO_TIPO[l.tipo] || ''}`}>{TIPOS[l.tipo]?.rotulo}</span> },
    { id: 'uo', rotulo: 'UO', largura: 112, celula: (l) => nomeDaUo(l.uo) },
    {
      id: 'endereco', rotulo: 'Endereço', tdClasse: quebra ? 'wrap' : '',
      celula: (l) => (ehResidencia(l) && !comPermissao
        ? <span className="t07-mascara"><Icone de={Lock} t={14} />{SO_COM}</span>
        : l.endereco),
    },
    { id: 'raio', rotulo: 'Raio', largura: 64, alinha: 'r', celula: (l) => textoDoRaio(l.raio_m) },
    { id: 'status', rotulo: 'Status', largura: 96, celula: (l) => (l.status === 'ativo' ? <span className="tgx suc"><i />{STATUS[l.status].rotulo}</span> : <span className="tgx wrn">{STATUS[l.status]?.rotulo}</span>) },
    {
      id: 'acoes', rotulo: '', thClasse: 'ca', tdClasse: 'ca',
      celula: (l) => <MenuDoLocal l={l} podeMexer={comPermissao || !ehResidencia(l)} aoEditar={aoEditar} aoExcluir={aoExcluir} />,
    },
  ];
}

// ---------- a edição (os campos da 08) ----------
const tiposOpcoes = LOCAIS.tipos.map((t) => ({ valor: t.id, rotulo: t.rotulo }));
const pessoasOpcoes = MOCK.base.pessoas.map((p) => ({ valor: p.matricula, rotulo: `${p.matricula} - ${p.nome}`, tabular: true }));
function porqueDaEdicao(v) {
  if (!v.nome?.trim()) return 'Dê um nome ao local';
  if (!v.endereco?.trim()) return 'Falta o endereço';
  const r = Number(String(v.raio).replace(/\D/g, ''));
  if (!r || r < RAIO.minimo_m || r > RAIO.maximo_m) return 'Raio entre 50 e 5.000 metros';
  if (TIPOS[v.tipo]?.dado_pessoal && !v.pessoa) return 'Residência pede a matrícula';
  return null;
}

// ---------- a importação ----------
function leCsv(texto) {
  const linhas = texto.replace(/^﻿/, '').split(/\r?\n/).filter((l) => l.trim());
  if (!linhas.length) return [];
  const sep = (linhas[0].match(/;/g) || []).length >= (linhas[0].match(/,/g) || []).length ? ';' : ',';
  return linhas.map((l) => {
    const cel = []; let atual = ''; let aspas = false;
    for (let i = 0; i < l.length; i += 1) {
      const c = l[i];
      if (c === '"') { if (aspas && l[i + 1] === '"') { atual += '"'; i += 1; } else aspas = !aspas; }
      else if (c === sep && !aspas) { cel.push(atual); atual = ''; }
      else atual += c;
    }
    cel.push(atual);
    return cel.map((x) => x.trim());
  });
}
const COLUNAS = [['nome', ['nome', 'local']], ['uo', ['uo']], ['tipo', ['tipo']], ['raio', ['raio', 'raio_m', 'raio (m)']], ['endereco', ['endereco', 'endereço']], ['matricula', ['matricula', 'matrícula']]];
async function leArquivo(arq) {
  const nome = arq.name || '';
  const ext = nome.toLowerCase().split('.').pop();
  if (ext !== 'xlsx' && ext !== 'csv') throw new Error('Este arquivo não é CSV nem XLSX.');
  if (arq.size > LIMITE) throw new Error('O arquivo passa de 5 MB.');
  const linhas = ext === 'xlsx' ? await readXlsxFile(arq) : leCsv(await arq.text());
  if (linhas.length < 2) throw new Error('A planilha está vazia: falta uma linha por local.');
  const cab = linhas[0].map((c) => normaliza(String(c ?? '')).trim());
  const idx = Object.fromEntries(COLUNAS.map(([k, nomes]) => [k, cab.findIndex((c) => nomes.map(normaliza).includes(c))]));
  const corpo = linhas.slice(1).filter((l) => l.some((c) => c != null && String(c).trim()));
  return {
    nome, tamanho: arq.size,
    linhas: corpo.map((l, i) => {
      const cel = (k) => (idx[k] >= 0 && l[idx[k]] != null ? String(l[idx[k]]).trim() : '');
      return { linha: i + 2, nome: cel('nome'), uoTexto: cel('uo'), tipoTexto: cel('tipo'), raioTexto: cel('raio'), endereco: cel('endereco'), matricula: cel('matricula') };
    }),
  };
}
const UOS_DA_UC = MOCK.base.uos;
const uoPeloNome = (t) => UOS_DA_UC.find((u) => normaliza(u.nome) === normaliza(t) || u.id === t)?.id || null;
const tipoPeloNome = (t) => LOCAIS.tipos.find((x) => normaliza(x.rotulo) === normaliza(t) || x.id === t)?.id || null;
function validaLinha(l) {
  const erros = [];
  const uo = l.uo ?? uoPeloNome(l.uoTexto);
  const tipo = l.tipo ?? tipoPeloNome(l.tipoTexto);
  const raio = Number(String(l.raioTexto).replace(/[^\d]/g, ''));
  if (!l.nome) erros.push({ motivo: 'Falta o nome' });
  if (!uo) erros.push({ motivo: l.uoTexto ? 'UO não existe na UC' : 'Falta a unidade organizacional', corrige: 'uo' });
  if (!tipo) erros.push({ motivo: l.tipoTexto ? 'Tipo não existe' : 'Falta o tipo', corrige: 'tipo' });
  if (!l.raioTexto) erros.push({ motivo: 'Falta o raio' });
  else if (!raio || raio < RAIO.minimo_m || raio > RAIO.maximo_m) erros.push({ motivo: 'Raio entre 50 e 5.000 m' });
  if (!l.endereco) erros.push({ motivo: 'Falta o endereço' });
  if (tipo && TIPOS[tipo]?.dado_pessoal) {
    if (!l.matricula) erros.push({ motivo: 'Residência pede a matrícula' });
    else if (!PESSOAS[l.matricula]) erros.push({ motivo: 'Matrícula não existe' });
  }
  return { ...l, uo, tipo, raio, erros, valida: !erros.length };
}

function Corrige({ linha, campo, aoMudar }) {
  const opcoes = campo === 'uo' ? UOS_DA_UC.map((u) => ({ valor: u.id, rotulo: u.nome })) : tiposOpcoes;
  return (
    <div className="t07-corrige">
      <CampoEscolha rotulo={null} valor={linha[campo]} opcoes={opcoes} placeholder={campo === 'uo' ? 'Escolha a unidade organizacional' : 'Escolha o tipo'} aoMudar={aoMudar} />
    </div>
  );
}

export default function LocaisSalvos({ aberto, etapaInicial = 'lista', locais, comPermissao, aoFechar, aoMudarLocais }) {
  const { faixa, largura, toast } = useGlobal();
  const [etapa, setEtapa] = useState(etapaInicial);
  const [editando, setEditando] = useState(null);
  const [v, setV] = useState(null);
  const [tentou, setTentou] = useState(false);
  const [arquivo, setArquivo] = useState(null);
  const [erroArquivo, setErroArquivo] = useState(null);
  const [arrastando, setArrastando] = useState(false);
  const [linhas, setLinhas] = useState(null);
  const [carregando, setCarregando] = useState(null);
  const [sair, setSair] = useState(false);
  const refArquivo = useRef(null);
  // cada abertura começa na lista (ou na etapa do quadro, pelo endereço)
  const abriu = useRef(aberto);
  useEffect(() => {
    if (aberto && !abriu.current) { setEtapa('lista'); setArquivo(null); setLinhas(null); setErroArquivo(null); setEditando(null); }
    abriu.current = aberto;
  }, [aberto]);
  // o meio da janela arredonda pra baixo, como os quadros (topo = (altura − caixa) / 2, o meio pixel pra baixo); a peça comum
  // arredonda pra cima a caixa (contorno local; vai no relatório)
  const acerta = () => {
    if (faixa === 'mob') return;
    // a lista só no tablet: no computador o quadro dela arredonda pra cima, como a peça comum
    for (const el of document.querySelectorAll(`.md.t07-modal-importar, .md.t07-modal-editar${faixa === 'tab' ? ', .md.t07-modal-locais' : ''}`)) {
      const h = el.offsetHeight; const H = window.innerHeight;
      if ((H - h) % 2) el.style.top = `${Math.ceil((H - h) / 2)}px`;
    }
  };
  useLayoutEffect(acerta);
  useEffect(() => {
    const ro = new ResizeObserver(() => acerta());
    const els = document.querySelectorAll('.md.t07-modal-importar, .md.t07-modal-editar, .md.t07-modal-locais');
    els.forEach((el) => ro.observe(el));
    window.addEventListener('resize', acerta);
    return () => { ro.disconnect(); window.removeEventListener('resize', acerta); };
  });
  const tablet = faixa === 'tab';
  const larguraLista = tablet ? Math.min(1120, largura - 48) : 1120;

  // ---- a lista
  const editar = (l) => { setEditando(l); setV({ nome: l.nome, tipo: l.tipo, uo: l.uo, endereco: l.endereco, raio: String(l.raio_m), status: l.status, pessoa: l.pessoa }); setTentou(false); setEtapa('editar'); };
  const excluir = (l) => {
    const antes = locais;
    aoMudarLocais(locais.filter((x) => x.id !== l.id));
    toast({ titulo: 'Local excluído', texto: l.nome, desfazer: () => aoMudarLocais(antes) });
  };
  const salvar = () => {
    setTentou(true);
    if (porqueDaEdicao(v)) return;
    const raio = Number(String(v.raio).replace(/\D/g, ''));
    aoMudarLocais(locais.map((x) => (x.id === editando.id ? { ...x, nome: v.nome.trim(), tipo: v.tipo, uo: v.uo, endereco: v.endereco.trim(), raio_m: raio, status: v.status, pessoa: TIPOS[v.tipo]?.dado_pessoal ? v.pessoa : null } : x)));
    setEtapa('lista');
  };

  // ---- a importação
  const escolheArquivo = async (arq) => {
    if (!arq) return;
    setErroArquivo(null);
    try { setArquivo(await leArquivo(arq)); } catch (e) { setArquivo(null); setErroArquivo(e.message || 'Não deu pra ler este arquivo.'); }
  };
  const valida = async () => {
    if (!arquivo || carregando) return;
    setCarregando('validar');
    await esperaDeGerar();
    setLinhas(arquivo.linhas.map((l) => ({ ...l })));
    setCarregando(null);
    setEtapa('validacao');
  };
  const validadas = linhas ? linhas.map(validaLinha) : [];
  const validas = validadas.filter((l) => l.valida);
  const comErro = validadas.length - validas.length;
  const importa = async () => {
    if (!validas.length || carregando) return;
    setCarregando('importar');
    await esperaDeGerar();
    const novos = validas.map((l, i) => ({
      id: `importado-${locais.length + i + 1}`,
      nome: TIPOS[l.tipo]?.dado_pessoal ? `Residência · ${l.matricula} - ${nomeDaPessoa(l.matricula)}` : l.nome,
      tipo: l.tipo, uo: l.uo, pessoa: TIPOS[l.tipo]?.dado_pessoal ? l.matricula : null, endereco: l.endereco, ponto: null, raio_m: l.raio, status: 'ativo',
    }));
    aoMudarLocais([...locais, ...novos]);
    setCarregando(null);
    setArquivo(null); setLinhas(null);
    setEtapa('lista');
  };
  const voltaDaImportacao = () => { if (arquivo) setSair(true); else { setArquivo(null); setErroArquivo(null); setEtapa('lista'); } };

  const porqueEd = v ? porqueDaEdicao(v) : null;
  const residenciaEd = v && TIPOS[v.tipo]?.dado_pessoal;
  const kb = arquivo?.tamanho != null ? `${Math.max(1, Math.round(arquivo.tamanho / 1024))} KB` : null;

  return (
    <>
      <Modal aberto={aberto && etapa === 'lista'} aoFechar={aoFechar} titulo="Locais salvos" largura={larguraLista} tamanho="lg" classe="t07-modal-locais"
        subtitulo="Os lugares que a operação consulta sempre: portaria, balança, posto, cliente e residência de colaborador"
        rodape={(
          <>
            <span className="hl">{rodapeDosLocais(locais)}</span>
            <span className="sp" />
            <button type="button" className="bt s" onClick={aoFechar}>Fechar</button>
            {comPermissao ? <button type="button" className="bt p lead" onClick={() => setEtapa('importar')}><Icone de={Upload} />Importar locais</button> : null}
          </>
        )}>
        {comPermissao ? (
          <div className="bn wrn sb t07-bn">
            <Icone de={Lock} />
            <span className="bc"><b>Residência de colaborador é dado pessoal</b><span>Finalidade: controle de jornada e de desvio de rota. O endereço só aparece pra quem tem a permissão de tripulações; pros outros perfis, fica mascarado.</span></span>
          </div>
        ) : (
          <div className="bn wrn sb t07-bn">
            <Icone de={Lock} />
            <span className="bc"><b>Você não tem a permissão de tripulações</b><span>As residências continuam na lista, pra consulta de passagem, mas o endereço fica mascarado pro seu perfil.</span></span>
          </div>
        )}
        <Tabela colunas={colunas({ comPermissao, quebra: tablet, aoEditar: editar, aoExcluir: excluir })} linhas={locais} paginar={false} fixo={false} rotulo="Locais salvos" />
      </Modal>

      <Modal aberto={aberto && etapa === 'editar'} aoFechar={() => setEtapa('lista')} tamanho="md" classe="t07-modal-editar"
        titulo={editando ? `Editar ${editando.nome}` : 'Editar local'} subtitulo={editando ? `${TIPOS[editando.tipo]?.rotulo} · ${nomeDaUo(editando.uo)}` : ''}
        rodape={(
          <>
            <span className="sp" />
            {tentou && porqueEd ? <span className="blk"><Icone de={CircleAlert} t={14} />{porqueEd}</span> : null}
            <button type="button" className="bt s" onClick={() => setEtapa('lista')}>Cancelar</button>
            <button type="button" className="bt p lead" onClick={salvar}><Icone de={Check} />Salvar</button>
          </>
        )}>
        {v ? (
          <div className="t07-grade-form">
            <CampoTexto rotulo="Local" obrigatorio valor={v.nome} aoMudar={(x) => setV((o) => ({ ...o, nome: x }))} erro={tentou && !v.nome?.trim() ? 'Dê um nome ao local' : null} />
            <CampoEscolha rotulo="Tipo" obrigatorio valor={v.tipo} opcoes={tiposOpcoes} aoMudar={(x) => setV((o) => ({ ...o, tipo: x }))} />
            <CampoEscolha rotulo="UO" obrigatorio valor={v.uo} opcoes={UOS_DA_UC.map((u) => ({ valor: u.id, rotulo: u.nome }))} aoMudar={(x) => setV((o) => ({ ...o, uo: x }))} />
            <CampoTexto rotulo="Raio" obrigatorio valor={v.raio} sufixo="m" inputMode="numeric" aoMudar={(x) => setV((o) => ({ ...o, raio: x.replace(/[^\d.]/g, '') }))}
              ajuda="Entre 50 e 5.000 metros." erro={tentou && porqueEd === 'Raio entre 50 e 5.000 metros' ? 'Entre 50 e 5.000 metros.' : null} />
            <div className="t07-grade-inteira">
              <CampoTexto rotulo="Endereço" obrigatorio valor={v.endereco} aoMudar={(x) => setV((o) => ({ ...o, endereco: x }))} erro={tentou && !v.endereco?.trim() ? 'Falta o endereço' : null} />
            </div>
            {residenciaEd ? (
              <CampoEscolha rotulo="Matrícula" obrigatorio valor={v.pessoa} opcoes={pessoasOpcoes} placeholder="Escolha a pessoa" buscaPlaceholder="Buscar nome ou matrícula"
                aoMudar={(x) => setV((o) => ({ ...o, pessoa: x }))} erro={tentou && !v.pessoa ? 'Residência pede a matrícula' : null} />
            ) : null}
            <Campo rotulo="Status">
              <Alternador rotulo="Status" valor={v.status} aoMudar={(x) => setV((o) => ({ ...o, status: x }))} opcoes={LOCAIS.status.map((s) => ({ valor: s.id, rotulo: s.rotulo }))} />
            </Campo>
          </div>
        ) : null}
      </Modal>

      <Modal aberto={aberto && etapa === 'importar'} aoFechar={voltaDaImportacao} tamanho="md" classe="t07-modal-importar" titulo="Importar locais salvos"
        subtitulo="Carrega em lote os locais de uma unidade organizacional, inclusive as residências"
        rodape={(
          <>
            <button type="button" className="bt s lead" onClick={() => baixa(MODELO)}><Icone de={Download} />Baixar modelo</button>
            <span className="sp" />
            {!arquivo ? <span className="blk"><Icone de={CircleAlert} t={14} />Escolha a planilha</span> : null}
            <button type="button" className="bt s" onClick={voltaDaImportacao}>Cancelar</button>
            <button type="button" className={`bt p${!arquivo ? ' ds' : ''}${carregando === 'validar' ? ' ld ctr' : ''}`} aria-disabled={!arquivo || carregando ? 'true' : undefined}
              aria-busy={carregando === 'validar' || undefined} onClick={valida}>
              <span className="lbl">Validar planilha</span>{carregando === 'validar' ? <Icone de={LoaderCircle} className="spin" /> : null}
            </button>
          </>
        )}>
        <input ref={refArquivo} type="file" accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden
          onChange={(e) => { escolheArquivo(e.target.files?.[0]); e.target.value = ''; }} />
        {arquivo ? (
          <div className="flr" style={{ width: '100%' }}>
            <span className="fi"><Icone de={FileSpreadsheet} /></span>
            <span className="fn"><b>{arquivo.nome}</b><small>{`${conta(arquivo.linhas.length, 'linha', 'linhas')}${kb ? ` · ${kb}` : ''}`}</small></span>
            <button type="button" className="bt s sm" onClick={() => refArquivo.current?.click()}>Trocar</button>
          </div>
        ) : (
          <div className="t07-envio">
            <button type="button" className={`dz${arrastando ? ' on' : ''}${erroArquivo ? ' er' : ''}`} style={{ width: '100%' }}
              onClick={() => refArquivo.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setArrastando(true); }} onDragLeave={() => setArrastando(false)}
              onDrop={(e) => { e.preventDefault(); setArrastando(false); escolheArquivo(e.dataTransfer.files?.[0]); }}>
              <Icone de={Upload} />
              <b>{arrastando ? 'Solte pra importar' : 'Arraste a planilha ou clique pra escolher'}</b>
              <small>CSV ou XLSX · uma linha por local · até 5 MB</small>
            </button>
            {erroArquivo ? <span className="hl er" role="alert"><Icone de={CircleX} t={14} /><span>{erroArquivo}</span></span> : null}
          </div>
        )}
        <div className="t07-colunas">
          <span className="fh">Colunas aceitas</span>
          <span className="t07-colunas-t">nome, UO, tipo, raio, endereço e matrícula</span>
          <span className="hl">Residência de colaborador pede a matrícula. Cada linha é conferida antes de gravar, e a que tem erro pode ser corrigida na validação.</span>
        </div>
      </Modal>

      <Modal aberto={aberto && etapa === 'validacao'} aoFechar={() => setSair(true)} tamanho="lg" largura={Math.min(1040, largura - 32)} classe="t07-modal-validacao"
        titulo="Importar locais salvos" subtitulo={arquivo ? `${arquivo.nome} · ${conta(validadas.length, 'linha', 'linhas')}` : ''}
        rodape={(
          <>
            <button type="button" className="bt s" onClick={() => setSair(true)}>Cancelar</button>
            <span className="sp" />
            {comErro ? <span className="blk"><Icone de={CircleAlert} t={14} />{comErro === 1 ? '1 linha com erro não entra' : `${comErro} linhas com erro não entram`}</span> : null}
            <button type="button" className="bt s" onClick={() => { setLinhas(null); setArquivo(null); setEtapa('importar'); }}>Trocar arquivo</button>
            <button type="button" className={`bt p lead${!validas.length ? ' ds' : ''}`} aria-disabled={!validas.length || carregando ? 'true' : undefined}
              aria-busy={carregando === 'importar' || undefined} title={!validas.length ? 'Nenhuma linha válida' : undefined} onClick={importa}>
              {carregando === 'importar' ? <Icone de={LoaderCircle} className="spin" /> : <Icone de={Check} />}{`Importar ${conta(validas.length, 'local', 'locais')}`}
            </button>
          </>
        )}>
        <div className="zsum">
          <span>{arquivo ? `${arquivo.nome} · ${conta(validadas.length, 'linha', 'linhas')}` : ''}</span>
          <span className="sp" />
          <span className="tgx suc"><i />{validas.length === 1 ? '1 válida' : `${validas.length} válidas`}</span>
          {comErro ? <span className="tgx dst"><i />{`${comErro} com erro`}</span> : null}
        </div>
        <div className="tw">
          <table className="tbl" aria-label="Linhas da planilha">
            <thead><tr><th className="r" style={{ width: 56 }}>Linha</th><th>Local</th><th style={{ width: 200 }}>Tipo</th><th style={{ width: 180 }}>UO</th><th className="r" style={{ width: 72 }}>Raio</th><th>Validação</th></tr></thead>
            <tbody>
              {validadas.map((l) => {
                const corrigeUo = l.erros.some((e) => e.corrige === 'uo'); const corrigeTipo = l.erros.some((e) => e.corrige === 'tipo');
                const muda = (k) => (x) => setLinhas((ls) => ls.map((y) => (y.linha === l.linha ? { ...y, [k]: x } : y)));
                return (
                  <tr key={l.linha}>
                    <td className="r tn">{l.linha}</td>
                    <td className="two"><b>{l.nome || '–'}</b><small>{l.endereco || 'sem endereço'}</small></td>
                    <td>{corrigeTipo || (l.tipoTexto && !l.tipo) ? <Corrige linha={l} campo="tipo" aoMudar={muda('tipo')} /> : (TIPOS[l.tipo]?.rotulo || '–')}</td>
                    <td>{corrigeUo || (l.uoTexto && !l.uo) ? <Corrige linha={l} campo="uo" aoMudar={muda('uo')} /> : (l.uo ? nomeDaUo(l.uo) : '–')}</td>
                    <td className="r tn">{l.raio ? `${numero(l.raio)}${NB}m` : '–'}</td>
                    <td>{l.valida ? <span className="sts"><i style={{ background: 'var(--success)' }} />Entra</span>
                      : l.erros.map((e) => <span key={e.motivo} className="zvl"><Icone de={CircleX} t={14} />{e.motivo}</span>)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <span className="hl">A unidade organizacional e o tipo dá pra corrigir aqui mesmo. O resto se corrige na planilha.</span>
      </Modal>

      <SairSemSalvar aberto={sair} texto="A planilha escolhida ainda não foi importada. Se sair agora, ela se perde."
        aoContinuar={() => setSair(false)} aoSair={() => { setSair(false); setArquivo(null); setLinhas(null); setErroArquivo(null); setEtapa('lista'); }} />
    </>
  );
}
