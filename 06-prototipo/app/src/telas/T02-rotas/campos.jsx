// Os campos de hora e de data da T02, com o número como o quadro desenha: o Início e o Fim do assistente e a vigência do
// passo 2 escrevem a hora e a data no algarismo do texto (o quadro não usa o tabular nesses campos), e a Janela do Novo
// local usa o tabular (o quadro marca com tab-num). O Até tem o "Sem data de fim" no vazio. É a mesma peça do ds
// (CampoHora e CampoData, folha 08), contornada aqui porque a do ds sempre põe o tabular e o placeholder dd/mm/aaaa.
import { useRef, useState } from 'react';
import { Calendar } from 'lucide-react';
import Icone from '../../ds/Icone.jsx';
import Ancorado from '../../ds/Ancorado.jsx';
import { Campo, EntradaDeHora } from '../../ds/Campos.jsx';
import { CalendarioDia } from '../../ds/Calendario.jsx';
import { data as fData } from '../../dados/formatos.js';

// a hora: digitada nas duas partes da hora, a peça do ds (EntradaDeHora, folha 08, 30/11), com o algarismo do texto ou o
// tabular, como o quadro
export function CampoHoraT02({ rotulo, obrigatorio, ajuda, erro: erroDeFora, valor, aoMudar, largura, tabular = false, semRotulo = false, rotuloAcessivel, desligado }) {
  const [erro, setErro] = useState(null);
  const campo = (
    <EntradaDeHora valor={valor} rotuloAcessivel={rotuloAcessivel || rotulo} obrigatorio={obrigatorio} invalido={!!(erro || erroDeFora)} desligado={desligado}
      tabular={tabular} aoInvalido={setErro} aoConfirmar={(n) => { if ((n || null) !== (valor || null)) aoMudar?.(n || null); }} />
  );
  if (semRotulo) return campo;
  return (
    <Campo rotulo={rotulo} obrigatorio={obrigatorio} ajuda={ajuda} erro={erro || erroDeFora} largura={largura}>
      {campo}
    </Campo>
  );
}

// a data: abre o calendário de dia único (folhas 07 e 08); o vazio mostra o placeholder do campo
export function CampoDiaT02({ rotulo, obrigatorio, ajuda, erro, valor, aoMudar, placeholder = 'dd/mm/aaaa', largura }) {
  const [aberto, setAberto] = useState(false);
  const ref = useRef(null);
  return (
    <Campo rotulo={rotulo} obrigatorio={obrigatorio} ajuda={ajuda} erro={erro} largura={largura}>
      <button ref={ref} type="button" className={`in in-bt${aberto ? ' fc' : ''}${erro ? ' er' : ''}`} aria-haspopup="dialog" aria-expanded={aberto}
        aria-label={`${rotulo}: ${valor ? fData(valor) : placeholder}`} onClick={() => setAberto((v) => !v)}>
        <span>{valor ? fData(valor) : <span className="pl">{placeholder}</span>}</span>
        <Icone de={Calendar} />
      </button>
      <Ancorado alvo={ref} aberto={aberto} aoFechar={() => setAberto(false)} className="pop" rotulo={rotulo}>
        <CalendarioDia valor={valor} aoMudar={aoMudar} aoFechar={() => setAberto(false)} aceitaFuturo />
      </Ancorado>
    </Campo>
  );
}
