import { useEffect, useState } from "react";
import { FiChevronDown, FiX } from "react-icons/fi";
import { FaSearch } from "react-icons/fa";
import styles from "./Vendas.module.css";
import { useVendas } from "../../hooks/useVendas";
import useAdmin from "../../../../../common/hooks/useAdmin";
import Carregando from "../../../../components/Carregando/Carregando";
import Paginacao from "../../../../../common/components/Paginacao/Paginacao";

const POR_PAGINA = 10;
const PERCENTUAL_AUTOR = 0.3;

const ORDENACOES = [
  { valor: "recentes", rotulo: "Mais recentes" },
  { valor: "antigos", rotulo: "Mais antigos" },
  { valor: "maior_valor", rotulo: "Maior valor" },
  { valor: "menor_valor", rotulo: "Menor valor" },
];

const FILTROS_PAGAMENTO = [
  { valor: "", rotulo: "Todos os pagamentos" },
  { valor: "Pago", rotulo: "Pago" },
  { valor: "Pendente", rotulo: "Pendente" },
  { valor: "Cancelado", rotulo: "Cancelado" },
];

const FILTROS_ENTREGA = [
  { valor: "", rotulo: "Todas" },
  { valor: "Pendente", rotulo: "Pendente" },
  { valor: "A caminho", rotulo: "Em trânsito" },
  { valor: "Entregue", rotulo: "Entregue" },
  { valor: "Cancelado", rotulo: "Cancelada" },
  { valor: "Não se aplica", rotulo: "Digital" },
];

const PERIODOS = [
  { valor: "", rotulo: "Todo o período" },
  { valor: "7", rotulo: "Últimos 7 dias" },
  { valor: "30", rotulo: "Últimos 30 dias" },
  { valor: "90", rotulo: "Últimos 90 dias" },
  { valor: "ano", rotulo: "Este ano" },
];

const formatarPreco = (valor) =>
  `R$ ${Number(valor || 0)
    .toFixed(2)
    .replace(".", ",")}`;

const formatarData = (data) =>
  data ? new Date(data).toLocaleDateString("pt-BR") : "";

function DropdownFiltro({ valor, opcoes, aberto, onToggle, onSelecionar }) {
  const opcaoAtual = opcoes.find((opcao) => opcao.valor === valor) || opcoes[0];

  return (
    <div className={styles.selectWrapper}>
      <button type="button" className={styles.selectDiv} onClick={onToggle}>
        <span className={styles.selectTexto}>{opcaoAtual.rotulo}</span>

        <FiChevronDown
          className={`${styles.selectIcon} ${
            aberto ? styles.selectIconAberto : ""
          }`}
        />
      </button>

      {aberto && (
        <div className={styles.opcoes}>
          {opcoes.map((opcao) => (
            <div
              key={opcao.valor || "todos"}
              className={`${styles.opcao} ${
                valor === opcao.valor ? styles.opcaoSelecionada : ""
              }`}
              onClick={() => onSelecionar(opcao.valor)}
            >
              {opcao.rotulo}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Vendas() {
  const {
    vendas,
    meta,
    carregando,
    erro,
    buscarVendas,
    autorizarRepasse,
    enviarPedido,
    marcarEntregue,
  } = useVendas();

  const { user } = useAdmin();

  const [pagina, setPagina] = useState(1);
  const [emAndamento, setEmAndamento] = useState(null);
  const [mensagem, setMensagem] = useState(null);

  const [busca, setBusca] = useState("");
  const [buscaAplicada, setBuscaAplicada] = useState("");
  const [dropdownAberto, setDropdownAberto] = useState(null);

  const obterPeriodo = (periodo) => {
    const hoje = new Date();
    const inicio = new Date(hoje);

    if (periodo === "7") inicio.setDate(hoje.getDate() - 6);
    if (periodo === "30") inicio.setDate(hoje.getDate() - 29);
    if (periodo === "90") inicio.setDate(hoje.getDate() - 89);

    if (periodo === "ano") {
      inicio.setMonth(0, 1);
      inicio.setHours(0, 0, 0, 0);
    }

    const converterData = (data) => {
      const ano = data.getFullYear();
      const mes = String(data.getMonth() + 1).padStart(2, "0");
      const dia = String(data.getDate()).padStart(2, "0");

      return `${ano}-${mes}-${dia}`;
    };

    return {
      dataInicio: periodo ? converterData(inicio) : "",
      dataFim: periodo ? converterData(hoje) : "",
    };
  };

  const [statusPagamento, setStatusPagamento] = useState("");
  const [statusEntrega, setStatusEntrega] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [ordem, setOrdem] = useState("recentes");

  useEffect(() => {
    const { dataInicio, dataFim } = obterPeriodo(periodo);

    buscarVendas(
      pagina,
      POR_PAGINA,
      buscaAplicada,
      statusPagamento,
      statusEntrega,
      dataInicio,
      dataFim,
      ordem,
    );
  }, [
    pagina,
    buscarVendas,
    buscaAplicada,
    statusPagamento,
    statusEntrega,
    periodo,
    ordem,
  ]);

  const handleBuscar = (e) => {
    e.preventDefault();

    setBuscaAplicada(busca.trim());
    setPagina(1);
  };

  const limparFiltros = () => {
    setBusca("");
    setBuscaAplicada("");
    setStatusPagamento("");
    setStatusEntrega("");
    setPeriodo("");
    setOrdem("recentes");
    setPagina(1);
    setDropdownAberto(null);
  };

  const alterarFiltro = (setter, valor) => {
    setter(valor);
    setPagina(1);
    setDropdownAberto(null);
  };

  const possuiFiltros = Boolean(
    busca.trim() ||
    buscaAplicada ||
    statusPagamento ||
    statusEntrega ||
    periodo ||
    ordem !== "recentes",
  );

  const executarAcao = async (vendaId, acao, sucesso) => {
    setEmAndamento(vendaId);
    setMensagem(null);

    const erroAcao = await acao(vendaId);

    setMensagem(
      erroAcao
        ? { tipo: "erro", texto: `Pedido #${vendaId}: ${erroAcao}` }
        : { tipo: "sucesso", texto: `Pedido #${vendaId}: ${sucesso}` },
    );

    setEmAndamento(null);

    const { dataInicio, dataFim } = obterPeriodo(periodo);

    await buscarVendas(
      pagina,
      POR_PAGINA,
      buscaAplicada,
      statusPagamento,
      statusEntrega,
      dataInicio,
      dataFim,
      ordem,
    );
  };

  const renderAcoes = (venda) => {
    const pago = venda.status_pagamento === "Pago";
    const ocupado = emAndamento === venda.id;
    const botoes = [];

    if (pago && !venda.repassado && user?.is_master) {
      botoes.push(
        <button
          key="repasse"
          type="button"
          className={styles.botaoPrincipal}
          disabled={ocupado}
          onClick={() =>
            executarAcao(
              venda.id,
              autorizarRepasse,
              "repasse de 30% autorizado.",
            )
          }
        >
          Autorizar repasse
        </button>,
      );
    }

    if (pago && venda.status_entrega === "Pendente") {
      botoes.push(
        <button
          key="enviar"
          type="button"
          className={styles.botao}
          disabled={ocupado}
          onClick={() =>
            executarAcao(venda.id, enviarPedido, "marcado como enviado.")
          }
        >
          Marcar como enviado
        </button>,
      );
    }

    if (venda.status_entrega === "A caminho") {
      botoes.push(
        <button
          key="Entregue"
          type="button"
          className={styles.botao}
          disabled={ocupado}
          onClick={() =>
            executarAcao(venda.id, marcarEntregue, "marcado como entregue.")
          }
        >
          Marcar como entregue
        </button>,
      );
    }

    return botoes.length > 0 ? (
      botoes
    ) : (
      <span className={styles.semAcao}>—</span>
    );
  };

  return (
    <main className={styles.mainContainer}>
      <div className={styles.topo}>
        <div className={styles.subcontainer}>
          <div>
            <h1 className={styles.titulo}>Gerenciar Pedidos</h1>
            <p>
              Acompanhe as vendas, o envio dos livros físicos e o repasse de
              <span className={styles.numero}>
                {" "}
                {PERCENTUAL_AUTOR * 100}%
              </span>{" "}
              aos autores.
            </p>
          </div>

          <button
            type="button"
            className={styles.limpar}
            onClick={limparFiltros}
            disabled={!possuiFiltros}
          >
            <FiX />
            Limpar Filtros
          </button>
        </div>
      </div>

      <div className={styles.container}>
        {mensagem && (
          <p
            className={
              mensagem.tipo === "erro" ? styles.mensagemErro : styles.mensagemOk
            }
          >
            {mensagem.texto}
          </p>
        )}

        {!user?.is_master && (
          <p className={styles.aviso}>
            Apenas administradores master podem autorizar repasses.
          </p>
        )}

        <form className={styles.filtroForm} onSubmit={handleBuscar}>
          <div className={styles.buscaWrapper}>
            <FaSearch className={styles.buscaIcon} />

            <input
              type="text"
              className={styles.inputBusca}
              placeholder="ID do pedido..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              aria-label="ID do pedido"
            />
          </div>

          <DropdownFiltro
            valor={ordem}
            opcoes={ORDENACOES}
            aberto={dropdownAberto === "ordem"}
            onToggle={() =>
              setDropdownAberto(dropdownAberto === "ordem" ? null : "ordem")
            }
            onSelecionar={(valor) => alterarFiltro(setOrdem, valor)}
          />

          <DropdownFiltro
            valor={statusPagamento}
            opcoes={FILTROS_PAGAMENTO}
            aberto={dropdownAberto === "pagamento"}
            onToggle={() =>
              setDropdownAberto(
                dropdownAberto === "pagamento" ? null : "pagamento",
              )
            }
            onSelecionar={(valor) => alterarFiltro(setStatusPagamento, valor)}
          />

          <DropdownFiltro
            valor={statusEntrega}
            opcoes={FILTROS_ENTREGA}
            aberto={dropdownAberto === "entrega"}
            onToggle={() =>
              setDropdownAberto(dropdownAberto === "entrega" ? null : "entrega")
            }
            onSelecionar={(valor) => alterarFiltro(setStatusEntrega, valor)}
          />

          <DropdownFiltro
            valor={periodo}
            opcoes={PERIODOS}
            aberto={dropdownAberto === "periodo"}
            onToggle={() =>
              setDropdownAberto(dropdownAberto === "periodo" ? null : "periodo")
            }
            onSelecionar={(valor) => alterarFiltro(setPeriodo, valor)}
          />

          <button type="submit" className={styles.btn}>
            <FaSearch />
            <span>Buscar</span>
          </button>
        </form>

        {carregando && vendas.length === 0 ? (
          <Carregando mensagem="Carregando vendas..." />
        ) : erro ? (
          <p className={styles.mensagemErro}>{erro}</p>
        ) : vendas.length === 0 ? (
          <p className={styles.vazio}>
            {busca.trim() ||
            statusPagamento ||
            statusEntrega ||
            periodo ||
            ordem !== "recentes"
              ? "Nenhuma venda encontrada com os filtros selecionados."
              : "Nenhuma venda registrada ainda."}
          </p>
        ) : (
          <div className={styles.tabelaWrapper}>
            <table className={styles.tabela}>
              <thead>
                <tr>
                  <th>Pedido</th>
                  <th>Comprador</th>
                  <th>Livros</th>
                  <th>Total</th>
                  <th>Pagamento</th>
                  <th>Entrega</th>
                  <th>Repasse ao autor</th>
                  <th>Ações</th>
                </tr>
              </thead>

              <tbody>
                {vendas.map((venda) => {
                  const totalLivros = (venda.itens_venda || []).reduce(
                    (acc, item) => acc + Number(item.subtotal),
                    0,
                  );

                  return (
                    <tr key={venda.id}>
                      <td>
                        <strong className={styles.numero}>#{venda.id}</strong>
                        <small className={styles.data}>
                          <span className={styles.numero}>
                            {formatarData(venda.data)}
                          </span>
                        </small>
                      </td>

                      <td>{venda.users_profile?.nome || "—"}</td>

                      <td>
                        <ul className={styles.livros}>
                          {(venda.itens_venda || []).map((item, index) => (
                            <li key={index}>
                              <span className={styles.numero}>{item.qtd}x</span>{" "}
                              {item.livros?.titulo || "Livro"}{" "}
                              <span className={styles.etiquetaMini}>
                                {item.fisico ? "Físico" : "E-book"}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </td>

                      <td>
                        <span className={styles.numero}>
                          {formatarPreco(venda.total)}
                        </span>
                      </td>

                      <td>
                        <span
                          className={`${styles.etiqueta} ${
                            venda.status_pagamento === "Pago"
                              ? styles.ok
                              : venda.status_pagamento === "Cancelado"
                                ? styles.cancelado
                                : styles.pendente
                          }`}
                        >
                          {venda.status_pagamento || "Pendente"}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`${styles.etiqueta} ${
                            venda.status_entrega === "Pendente"
                              ? styles.entregaPendente
                              : venda.status_entrega === "Cancelado"
                                ? styles.cancelado
                                : ""
                          }`}
                        >
                          {venda.status_entrega || "Não se aplica"}
                        </span>
                      </td>

                      <td>
                        {venda.repassado ? (
                          <span className={`${styles.etiqueta} ${styles.ok}`}>
                            Repassado
                          </span>
                        ) : (
                          <span
                            className={`${styles.etiqueta} ${styles.valorRepasse}`}
                          >
                            {formatarPreco(totalLivros * PERCENTUAL_AUTOR)}
                          </span>
                        )}
                      </td>

                      <td>
                        <div className={styles.acoes}>{renderAcoes(venda)}</div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {meta?.totalPages > 1 && (
          <div className={styles.paginacao}>
            <Paginacao
              totalPaginas={meta?.totalPages}
              paginaAtual={pagina}
              onMudarPagina={setPagina}
              totalItems={meta?.totalItems}
            />
          </div>
        )}
      </div>
    </main>
  );
}
