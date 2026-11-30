// A vitrine (abertura, C2): as peças do design system lado a lado, fora do menu, em /_vitrine. Cada peça aparece com os
// estados dela, montada com o dado do mock, pra conferir contra a folha onde está desenhada (03-design-system/folhas/).
// ?peca=mapa abre só o mapa, no tamanho e na câmera do quadro T05-00, pra conferir a base e os nomes.
import { useState } from 'react';
import { Download, Plus, Search } from 'lucide-react';
import { Topo } from '../casca/Casca.jsx';
import { useBusca } from '../estado/endereco.js';
import Mapa from '../mapa/Mapa.jsx';
import { Uo, Veiculo, Parada, Agrupamento, Area, Previsto, Realizado } from '../mapa/marcadores.jsx';
import { P } from '../mapa/geometria.js';
import Icone from './Icone.jsx';
import Abas from './Abas.jsx';
import { Estado, Pedido } from './Estados.jsx';
import { Rodape, MostrarMais } from './Tabela.jsx';
import { CampoTexto, CampoData, CampoHora, CampoEscolha, Alternador, Interruptor, Caixa, Stepper } from './Campos.jsx';
import { Modal } from './Camadas.jsx';
import { useGlobal } from '../estado/global.jsx';

function Secao({ titulo, children }) {
  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
      <span className="ysh">{titulo}</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)', alignItems: 'flex-start' }}>{children}</div>
    </section>
  );
}

export default function Vitrine() {
  const { pega } = useBusca();
  const { toast } = useGlobal();
  const [aba, setAba] = useState('a');
  const [texto, setTexto] = useState('Entorno da Savassi');
  const [dia, setDia] = useState('2026-09-17');
  const [hora, setHora] = useState('08:00');
  const [esc, setEsc] = useState(null);
  const [alt, setAlt] = useState('pdf');
  const [lig, setLig] = useState(true);
  const [cx, setCx] = useState(true);
  const [st, setSt] = useState(10);
  const [pag, setPag] = useState(1);
  const [modal, setModal] = useState(false);

  if (pega('peca') === 'mapa') {
    return (
      <>
        <Topo titulo="Vitrine · mapa" />
        <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
          <Mapa camera={{ cx: 444, cy: 767, z: 1 }} estilo={{ width: 888, height: 968, flex: '0 0 888px', borderRadius: 0 }} rotulo="Mapa de BH" />
        </div>
      </>
    );
  }

  return (
    <>
      <Topo titulo="Vitrine" />
      <div className="tcont rola so-y com-respiro" style={{ gap: 'var(--space-8)' }}>
        <Secao titulo="Botões (folha 07)">
          <button type="button" className="bt p">Primário</button>
          <button type="button" className="bt s">Secundário</button>
          <button type="button" className="bt g">Fantasma</button>
          <button type="button" className="bt dg">Destrutivo</button>
          <button type="button" className="bt p ds" aria-disabled="true">Apagado</button>
          <button type="button" className="bt p lead"><Icone de={Plus} />Com ícone</button>
          <button type="button" className="bt s sm lead"><Icone de={Download} />Pequeno</button>
          <button type="button" className="bt g io" aria-label="Buscar"><Icone de={Search} /></button>
        </Secao>
        <Secao titulo="Abas (folha 08)">
          <Abas rotulo="Exemplo" abas={[{ id: 'a', rotulo: 'Operação' }, { id: 'b', rotulo: 'Eventos de condução' }, { id: 'c', rotulo: 'Com número', n: 3 }]} valor={aba} aoMudar={setAba} estilo={{ width: 520 }} />
        </Secao>
        <Secao titulo="Campos (folha 08)">
          <CampoTexto rotulo="Nome da área" obrigatorio valor={texto} aoMudar={setTexto} largura={280} />
          <CampoTexto rotulo="Com erro" valor="" erro="Diga o nome da área." largura={280} />
          <CampoData rotulo="Data" valor={dia} aoMudar={setDia} largura={200} />
          <CampoHora rotulo="Hora" valor={hora} aoMudar={setHora} largura={140} />
          <CampoEscolha rotulo="Modelo do ativo" valor={esc} aoMudar={setEsc} placeholder="Escolha" largura={240}
            opcoes={[{ valor: 'vuc', rotulo: 'VUC 3/4' }, { valor: 'toco', rotulo: 'Toco' }, { valor: 'truck', rotulo: 'Truck' }]} />
          <Stepper rotulo="Tolerância" valor={st} aoMudar={setSt} sufixo="min" />
        </Secao>
        <Secao titulo="Seleção (folha 08)">
          <Alternador rotulo="Formato" opcoes={[{ valor: 'pdf', rotulo: 'PDF' }, { valor: 'xlsx', rotulo: 'Excel' }]} valor={alt} aoMudar={setAlt} largura={240} />
          <Interruptor rotulo="WhatsApp" ligado={lig} aoMudar={setLig} />
          <Caixa rotulo="Marcar" marcada={cx} aoMudar={setCx}>Marcar</Caixa>
        </Secao>
        <Secao titulo="Rodapé da lista (folha 08, C-154 e C-213)">
          <div style={{ width: 640 }}><Rodape total={193} ini={(pag - 1) * 20 + 1} fim={Math.min(pag * 20, 193)} pagina={pag} paginas={10} nome="registros" aoPagina={setPag} /></div>
          <div style={{ width: 360 }}><MostrarMais mostrando={20} total={193} nome="registros" aoMais={() => {}} /></div>
        </Secao>
        <Secao titulo="Estados (folha 09)">
          <div className="tw" style={{ width: 420, height: 260, display: 'flex' }}><Estado titulo="Nada alterado neste recorte" texto="Amplie o período ou limpe os filtros." acoes={[{ rotulo: 'Limpar filtros', aoClicar: () => {} }]} /></div>
          <div className="tw" style={{ width: 420, height: 260, display: 'flex' }}><Pedido falta="uc" texto="O log mostra as alterações feitas na unidade de controle." aoEscolher={() => {}} /></div>
        </Secao>
        <Secao titulo="Camadas (folha 09)">
          <button type="button" className="bt s" onClick={() => setModal(true)}>Abrir modal</button>
          <button type="button" className="bt s" onClick={() => toast({ titulo: 'Log de alterações baixado', texto: '16/09 a 17/09/2026 · Excel' })}>Mostrar toast</button>
          <Modal aberto={modal} aoFechar={() => setModal(false)} titulo="Exemplo de modal" subtitulo="O corpo rola por dentro" tamanho="sm"
            rodape={<><span className="sp" /><button type="button" className="bt s" onClick={() => setModal(false)}>Fechar</button></>}>
            <p className="md-texto">O modal entra em 220 e sai em 180, só apagando.</p>
          </Modal>
        </Secao>
        <Secao titulo="Mapa (folhas 11 e 12)">
          <Mapa camera={{ cx: 520, cy: 900, z: 1 }} estilo={{ width: 520, height: 360 }} borda rotulo="Mapa de exemplo"
            camadas={(
              <>
                <Area uso="proibida" centro={P(-19.9632, -43.9958)} raio={40} />
                <Previsto pontos={[P(-19.9762, -44.0231), P(-19.9640, -44.0150), P(-19.9600, -44.0000)]} />
                <Realizado pontos={[P(-19.9762, -44.0231), P(-19.9700, -44.0200)]} base={6} />
                <Uo x={P(-19.9762, -44.0231)[0]} y={P(-19.9762, -44.0231)[1]} nome="CD Barreiro" />
                <Parada x={P(-19.9640, -44.0150)[0]} y={P(-19.9640, -44.0150)[1]} n={1} />
                <Parada x={P(-19.9600, -44.0000)[0]} y={P(-19.9600, -44.0000)[1]} n={2} proxima />
                <Veiculo x={P(-19.9700, -44.0200)[0]} y={P(-19.9700, -44.0200)[1]} direcao={40} preso alerta />
                <Agrupamento x={P(-19.9550, -44.0300)[0]} y={P(-19.9550, -44.0300)[1]} n={3} />
              </>
            )} />
        </Secao>
      </div>
    </>
  );
}
