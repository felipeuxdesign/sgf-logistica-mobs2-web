// T03-06 e T03-07 · Importar programação (R7): o modal md com o envio de arquivo da folha 08 e, validada a planilha, o lg
// da folha 14 com o que entra, o que não entra e o motivo de cada linha, na ordem do arquivo. A data escolhida vale pra
// planilha inteira; Validar planilha só libera com o arquivo, com o que falta no rodapé. O veículo de outro tipo troca ali
// mesmo, com a lista só do tipo previsto e livre no dia; o resto se corrige na planilha (Trocar arquivo volta pro envio).
// Importar N escalas carrega e fecha; o resultado no dia não está no desenho, e o dia fica como estava (divergencias.md).
// O protótipo lê a planilha de verdade: XLSX pelo read-excel-file e CSV com código próprio (P-06).
import { useEffect, useRef, useState } from 'react';
import readXlsxFile from 'read-excel-file';
import { Check, ChevronDown, ChevronUp, CircleAlert, CircleX, Download, FileSpreadsheet, LoaderCircle, Upload } from 'lucide-react';
import { Modal, SairSemSalvar } from '../../ds/Camadas.jsx';
import Icone from '../../ds/Icone.jsx';
import Ancorado from '../../ds/Ancorado.jsx';
import { useGlobal } from '../../estado/global.jsx';
import { ROTAS, UOS } from '../../dados/mock.js';
import { dataCurta, conta, normaliza } from '../../dados/formatos.js';
import { baixa, esperaDeGerar } from '../../simulacao/baixar.js';
import {
  PROG, ORDEM_UOS, textoAtivo, textoPessoa, ativoPelaPlaca, validaLinhas, textoDoMotivo, trocaDaLinha, rodapeDaTroca, linhasDaAmostra,
} from './dados.js';
import { CampoDia, Duas } from './pecas/Campos.jsx';
import { useFocoAoAbrir, SAIR_SEM_SALVAR } from './pecas/foco.js';

const LIMITE = 5 * 1024 * 1024;
const AMOSTRA = PROG.importacao.planilha.arquivo;

// o CSV separado por ; ou , (a primeira linha diz qual), com aspas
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
// a hora pode chegar como texto (06:00), número de Excel (0,25) ou data
function horaDaCelula(v) {
  if (v == null || v === '') return '';
  if (v instanceof Date) return `${String(v.getUTCHours()).padStart(2, '0')}:${String(v.getUTCMinutes()).padStart(2, '0')}`;
  if (typeof v === 'number') { const m = Math.round((v % 1) * 1440); return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; }
  const s = String(v).trim();
  const m = s.match(/^(\d{1,2})[:h](\d{2})/);
  return m ? `${m[1].padStart(2, '0')}:${m[2]}` : s;
}
const texto = (v) => (v == null ? '' : String(v).trim());
const COLUNAS = [['rota', ['rota']], ['inicio', ['inicio', 'hora', 'hora de inicio']], ['placa', ['veiculo_placa', 'veiculo (placa)', 'placa', 'veiculo']], ['motorista', ['funcionario', 'motorista']], ['auxiliar', ['auxiliar']]];
// a coluna de quem dirige: a tela diz funcionário (P13, 01/12), e a planilha que ainda diz motorista continua valendo

async function leArquivo(arq) {
  const nome = arq.name || '';
  const ext = nome.toLowerCase().split('.').pop();
  if (ext !== 'xlsx' && ext !== 'csv') throw new Error('Este arquivo não é CSV nem XLSX.');
  if (arq.size > LIMITE) throw new Error('O arquivo passa de 5 MB.');
  const linhas = ext === 'xlsx' ? await readXlsxFile(arq) : leCsv(await arq.text());
  if (!linhas.length) throw new Error('A planilha está vazia.');
  const cab = linhas[0].map((c) => normaliza(texto(c)));
  const idx = Object.fromEntries(COLUNAS.map(([k, nomes]) => [k, cab.findIndex((c) => nomes.includes(c))]));
  const faltam = [['rota', 'rota'], ['inicio', 'início'], ['placa', 'veículo (placa)'], ['motorista', 'funcionário']].filter(([k]) => idx[k] < 0).map(([, t]) => t);
  if (faltam.length) throw new Error(`${faltam.length === 1 ? 'Falta a coluna' : 'Faltam as colunas'} ${faltam.length <= 1 ? faltam.join('') : `${faltam.slice(0, -1).join(', ')} e ${faltam[faltam.length - 1]}`}.`);
  const corpo = linhas.slice(1).map((r, i) => ({ r, linha: i + 2 })).filter(({ r }) => r.some((c) => texto(c)));
  if (!corpo.length) throw new Error('A planilha não tem nenhuma escala.');
  return corpo.map(({ r, linha }) => {
    const placa = texto(r[idx.placa]);
    const a = ativoPelaPlaca(placa);
    return {
      linha, rota: texto(r[idx.rota]).toUpperCase(), inicio: horaDaCelula(r[idx.inicio]), veiculo: a ? a.codigo : null, placa,
      motorista: texto(r[idx.motorista]) || null, auxiliar: idx.auxiliar >= 0 ? texto(r[idx.auxiliar]) || null : null,
    };
  });
}

// o veículo da linha que troca ali mesmo: a lista só do tipo previsto, livre no dia (folha 14)
function TrocaVeiculo({ linha, linhas, dia, aoMudar }) {
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState(0);
  const ref = useRef(null);
  const refBt = useRef(null);
  const opcoes = trocaDaLinha(linha, linhas);
  const rota = ROTAS[linha.rota];
  const erro = linha.erros.some((e) => e.motivo === 'veiculo_de_outro_tipo');
  const escolhe = (cod) => { aoMudar(cod); setAberto(false); refBt.current?.focus({ preventScroll: true }); };
  const tecla = (e) => {
    if (!aberto) { if (e.key === 'ArrowDown') { e.preventDefault(); setAberto(true); setAtivo(0); } return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); setAtivo((a) => Math.min(a + 1, opcoes.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAtivo((a) => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); if (opcoes[ativo]) escolhe(opcoes[ativo]); }
  };
  return (
    <>
      <div ref={ref} className={`in in-campo${aberto ? ' fc' : ''}${erro ? ' er' : ''}`}>
        <button ref={refBt} type="button" className="in-rot" aria-haspopup="listbox" aria-expanded={aberto}
          aria-label={`Veículo da linha ${linha.linha}: ${textoAtivo(linha.veiculo) || linha.placa}`} onKeyDown={tecla}
          onClick={() => { setAtivo(Math.max(0, opcoes.indexOf(linha.veiculo))); setAberto((v) => !v); }}>
          <span>{linha.veiculo ? textoAtivo(linha.veiculo) : linha.placa}</span>
        </button>
        <Icone de={aberto ? ChevronUp : ChevronDown} />
      </div>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="lb t03-lb" role="presentation" largura={ref.current?.offsetWidth} focoInicial={false}>
        <div className="t03-lb-vao" />
        <div role="listbox" aria-label={`Veículo da linha ${linha.linha}`} className="rola so-y t03-lb-itens">
          {opcoes.map((cod, i) => (
            <div key={cod} role="option" aria-selected={cod === linha.veiculo} className={`li${i === ativo ? ' hv' : ''}${cod === linha.veiculo ? ' sel' : ''}`}
              onMouseDown={(e) => e.preventDefault()} onMouseEnter={() => setAtivo(i)} onClick={() => escolhe(cod)}>
              <span>{textoAtivo(cod)}</span>{cod === linha.veiculo ? <Icone de={Check} /> : null}
            </div>
          ))}
        </div>
        <div className="t03-lb-vao" />
        <div className="lf tab-num">{rodapeDaTroca(rota?.modelo || '', opcoes.length, dia)}</div>
      </Ancorado>
    </>
  );
}

// o modal nasce no envio, sem arquivo; o ?ref=T03-07 nasce na validação, com a planilha de amostra lida
const etapaInicial = (alvo) => (alvo?.etapa === 'validacao' ? 'validacao' : 'envio');
const arquivoInicial = (alvo) => (alvo?.etapa === 'validacao' ? { nome: AMOSTRA, tamanho: null, linhas: linhasDaAmostra() } : null);
const linhasIniciais = (alvo) => (alvo?.etapa === 'validacao' ? linhasDaAmostra() : null);

export default function ModalImportar({ alvo, dataInicial, aoFechar }) {
  const { largura: larguraJanela } = useGlobal();
  const aberto = !!alvo;
  const [etapa, setEtapa] = useState(() => etapaInicial(alvo));
  const [dia, setDia] = useState(dataInicial);
  const [arquivo, setArquivo] = useState(() => arquivoInicial(alvo)); // { nome, tamanho, linhas }
  const [erroArquivo, setErroArquivo] = useState(null);
  const [linhas, setLinhas] = useState(() => linhasIniciais(alvo)); // as linhas lidas, com o veículo trocado na tela
  const [trocou, setTrocou] = useState(false);
  const [arrastando, setArrastando] = useState(false);
  const [carregando, setCarregando] = useState(null); // 'validar' | 'importar'
  const [sair, setSair] = useState(false);
  const refArquivo = useRef(null);
  useEffect(() => {
    if (!aberto) { setSair(false); setCarregando(null); return; }
    setDia(dataInicial); setErroArquivo(null); setTrocou(false); setArrastando(false);
    setEtapa(etapaInicial(alvo)); setArquivo(arquivoInicial(alvo)); setLinhas(linhasIniciais(alvo));
  }, [aberto]); // eslint-disable-line react-hooks/exhaustive-deps

  useFocoAoAbrir(aberto, '.md.t03-importar');
  useFocoAoAbrir(sair, SAIR_SEM_SALVAR);
  const escolheArquivo = async (arq) => {
    if (!arq) return;
    setErroArquivo(null);
    try {
      const lidas = await leArquivo(arq);
      setArquivo({ nome: arq.name, tamanho: arq.size, linhas: lidas });
    } catch (e) {
      setArquivo(null);
      setErroArquivo(e.message || 'Não deu pra ler este arquivo.');
    }
  };
  const pedeFechar = () => { if (trocou && etapa === 'validacao' && !carregando) setSair(true); else { setSair(false); aoFechar(); } };
  const valida = async () => {
    if (!arquivo || carregando) return;
    setCarregando('validar');
    await esperaDeGerar();
    setLinhas(arquivo.linhas.map((l) => ({ ...l })));
    setTrocou(false);
    setCarregando(null);
    setEtapa('validacao');
  };
  const trocaArquivo = () => { setEtapa('envio'); setArquivo(null); setLinhas(null); setTrocou(false); setErroArquivo(null); };
  const validadas = linhas ? validaLinhas(linhas) : [];
  // a linha que nasceu com o veículo de outro tipo guarda a lista, mesmo depois de trocada
  const trocaveis = new Set(linhas ? validaLinhas(arquivo?.linhas || []).filter((l) => l.erros.some((e) => e.corrigivel)).map((l) => l.linha) : []);
  const validas = validadas.filter((l) => l.valida).length;
  const comErro = validadas.length - validas;
  const importa = async () => {
    if (!validas || carregando) return;
    setCarregando('importar');
    await esperaDeGerar();
    setCarregando(null);
    aoFechar();
  };
  const naValidacao = etapa === 'validacao' && !!linhas;
  // o envio vira a validação no mesmo modal, que troca de largura no lugar, sem animar (movimento.md, No código, 5);
  // a largura vai em linha (o md de 720 e o lg de 1040, que no tablet é a janela menos 32, folha 17)
  const p = naValidacao ? validacao() : envio();
  return (
    <>
      <Modal aberto={aberto} aoFechar={pedeFechar} titulo="Importar programação" subtitulo={p.subtitulo} tamanho="md" largura={p.largura}
        classe="t03-importar" rodape={p.rodape}>
        {p.corpo}
      </Modal>
      <SairSemSalvar aberto={sair} aoContinuar={() => setSair(false)} aoSair={() => { setSair(false); aoFechar(); }} />
    </>
  );

  function validacao() {
    const uos = ORDEM_UOS.filter((u) => validadas.some((l) => ROTAS[l.rota]?.uo === u)).map((u) => UOS[u].nome);
    const juntaUos = uos.length <= 1 ? uos.join('') : `${uos.slice(0, -1).join(', ')} e ${uos[uos.length - 1]}`;
    return {
      subtitulo: `Escalas de ${dataCurta(dia)}${juntaUos ? ` · ${juntaUos}` : ''}`,
      largura: Math.min(1040, larguraJanela - 32),
      rodape: (
        <>
          <button type="button" className="bt s" onClick={pedeFechar}>Cancelar</button>
          <span className="sp" />
          {comErro ? <span className="blk"><Icone de={CircleAlert} t={14} />{comErro === 1 ? '1 linha com erro não entra' : `${comErro} linhas com erro não entram`}</span> : null}
          <button type="button" className="bt s" onClick={trocaArquivo}>Trocar arquivo</button>
          <button type="button" className={`bt p lead${!validas ? ' ds' : ''}`} aria-disabled={!validas || carregando ? 'true' : undefined}
            aria-busy={carregando === 'importar' || undefined} title={!validas ? 'Nenhuma linha válida' : undefined} onClick={importa}>
            {carregando === 'importar' ? <Icone de={LoaderCircle} className="spin" /> : <Icone de={Check} />}{`Importar ${conta(validas, 'escala', 'escalas')}`}
          </button>
        </>
      ),
      corpo: (
        <>
          <div className="zsum">
            <span>{`${arquivo?.nome} · ${conta(validadas.length, 'linha', 'linhas')}`}</span>
            <span className="sp" />
            <span className="tgx suc"><i />{validas === 1 ? '1 válida' : `${validas} válidas`}</span>
            {comErro ? <span className="tgx dst"><i />{`${comErro} com erro`}</span> : null}
          </div>
          <div className="tw">
            <table className="tbl" aria-label="Linhas da planilha">
              <thead>
                <tr><th className="r" style={{ width: 56 }}>Linha</th><th>Rota</th><th>Início</th><th>Veículo</th><th>Funcionário · auxiliar</th><th>Validação</th></tr>
              </thead>
              <tbody>
                {validadas.map((l) => {
                  const rota = ROTAS[l.rota];
                  return (
                    <tr key={l.linha}>
                      <td className="r tn">{l.linha}</td>
                      <td className="two"><b>{l.rota || '–'}</b><small>{rota ? `prevê ${rota.modelo}` : 'não cadastrada'}</small></td>
                      <td className="tn">{l.inicio}</td>
                      {trocaveis.has(l.linha) ? (
                        <td style={{ width: 300 }}>
                          <TrocaVeiculo linha={l} linhas={validadas} dia={dia}
                            aoMudar={(cod) => { setLinhas((ls) => ls.map((x) => (x.linha === l.linha ? { ...x, veiculo: cod } : x))); setTrocou(true); }} />
                        </td>
                      ) : <td>{l.veiculo ? textoAtivo(l.veiculo) : l.placa}</td>}
                      <td className="two">{l.motorista ? textoPessoa(l.motorista) : '–'}<small>{l.auxiliar ? textoPessoa(l.auxiliar) : 'sem auxiliar'}</small></td>
                      <td className={l.erros.length > 1 ? 't03-erros' : undefined}>
                        {l.valida ? <span className="sts"><i style={{ background: 'var(--success)' }} />Válida</span>
                          : l.erros.map((e) => <span key={e.motivo} className="zvl"><Icone de={CircleX} t={14} />{textoDoMotivo(e)}</span>)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {comErro || trocaveis.size ? <span className="hl">Veículo de outro tipo dá pra trocar aqui mesmo: a lista só traz o tipo previsto na rota. O resto se corrige na planilha.</span> : null}
        </>
      ),
    };
  }

  function envio() {
    const kb = arquivo?.tamanho != null ? `${Math.max(1, Math.round(arquivo.tamanho / 1024))} KB` : null;
    return {
      subtitulo: 'Escalas de uma data, de uma planilha',
      largura: undefined,
      rodape: (
        <>
          <button type="button" className="bt s lead" onClick={() => baixa(AMOSTRA)}><Icone de={Download} />Baixar modelo</button>
          <span className="sp" />
          {!arquivo ? <span className="blk"><Icone de={CircleAlert} t={14} />Escolha a planilha</span> : null}
          <button type="button" className="bt s" onClick={pedeFechar}>Cancelar</button>
          <button type="button" className={`bt p${!arquivo ? ' ds' : ''}${carregando === 'validar' ? ' ld ctr' : ''}`} aria-disabled={!arquivo || carregando ? 'true' : undefined}
            aria-busy={carregando === 'validar' || undefined} onClick={valida}>
            <span className="lbl">Validar planilha</span>{carregando === 'validar' ? <Icone de={LoaderCircle} className="spin" /> : null}
          </button>
        </>
      ),
      corpo: (
        <>
          <input ref={refArquivo} type="file" accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden
            onChange={(e) => { escolheArquivo(e.target.files?.[0]); e.target.value = ''; }} />
          {arquivo ? (
            <div className="flr" style={{ width: '100%' }}>
              <span className="fi"><Icone de={FileSpreadsheet} /></span>
              <span className="fn"><b>{arquivo.nome}</b><small>{`${conta(arquivo.linhas.length, 'linha', 'linhas')}${kb ? ` · ${kb}` : ''}`}</small></span>
              <button type="button" className="bt s sm" onClick={() => refArquivo.current?.click()}>Trocar</button>
            </div>
          ) : (
            <div className="t03-envio">
              <button type="button" className={`dz${arrastando ? ' on' : ''}${erroArquivo ? ' er' : ''}`} style={{ width: '100%' }}
                onClick={() => refArquivo.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setArrastando(true); }} onDragLeave={() => setArrastando(false)}
                onDrop={(e) => { e.preventDefault(); setArrastando(false); escolheArquivo(e.dataTransfer.files?.[0]); }}>
                <Icone de={Upload} />
                <b>{arrastando ? 'Solte pra importar' : 'Arraste a planilha ou clique pra escolher'}</b>
                <small>CSV ou XLSX · uma linha por escala · até 5 MB</small>
              </button>
              {erroArquivo ? <span className="hl er" role="alert"><Icone de={CircleX} t={14} /><span>{erroArquivo}</span></span> : null}
            </div>
          )}
          <Duas>
            <CampoDia rotulo="Data das escalas" obrigatorio valor={dia} aoMudar={setDia} ajuda="Vale pra todas as linhas da planilha." />
            <span />
          </Duas>
          <div className="t03-colunas">
            <span className="fh">Colunas aceitas</span>
            <span className="t03-colunas-t">rota, início, veículo (placa), funcionário e auxiliar</span>
            <span className="hl">O veículo precisa ser do tipo previsto na rota; a linha com outro tipo pode ser trocada na validação.</span>
          </div>
        </>
      ),
    };
  }
}
