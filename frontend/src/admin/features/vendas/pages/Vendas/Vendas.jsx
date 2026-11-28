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
const CHAVE_COLUNAS = "vendas_colunas_visiveis";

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

const COLUNAS_TABELA = [
  { id: "comprador", rotulo: "Comprador" },
  { id: "livros", rotulo: "Livros" },
  { id: "total", rotulo: "Total" },
  { id: "pagamento", rotulo: "Pagamento" },
  { id: "entrega", rotulo: "Entrega" },
  { id: "repasse", rotulo: "Repasse ao autor" },
];

const COLUNAS_PADRAO = COLUNAS_TABELA.map((coluna) => coluna.id);

const carregarColunas = () => {
  try {
    const armazenadas = localStorage.getItem(CHAVE_COLUNAS);

    if (!armazenadas) return COLUNAS_PADRAO;

    const parseadas = JSON.parse(armazenadas);

    if (!Array.isArray(parseadas)) return COLUNAS_PADRAO;

    return COLUNAS_PADRAO.filter((id) => parseadas.includes(id));
  } catch {
    return COLUNAS_PADRAO;
  }
};

const formatarPreco = (valor) =>
  `R$ ${Number(valor || 0)
    .toFixed(2)
    .replace(".", ",")}`;

const formatarData = (data) =>
  data ? new Date(data).toLocaleDateString("pt-BR") : "";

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

  const [statusPagamento, setStatusPagamento] = useState("");
  const [statusEntrega, setStatusEntrega] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [ordem, setOrdem] = useState("recentes");

  const [colunasVisiveis, setColunasVisiveis] = useState(carregarColunas);

  const obterPeriodo = (periodoSelecionado) => {
    const hoje = new Date();
    const inicio = new Date(hoje);

    if (periodoSelecionado === "7") {
      inicio.setDate(hoje.getDate() - 6);
    }

    if (periodoSelecionado === "30") {
      inicio.setDate(hoje.getDate() - 29);
    }

    if (periodoSelecionado === "90") {
      inicio.setDate(hoje.getDate() - 89);
    }

    if (periodoSelecionado === "ano") {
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
      dataInicio: periodoSelecionado ? converterData(inicio) : "",
      dataFim: periodoSelecionado ? converterData(hoje) : "",
    };
  };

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

  useEffect(() => {
    localStorage.setItem(CHAVE_COLUNAS, JSON.stringify(colunasVisiveis));
  }, [colunasVisiveis]);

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

  const alterarFiltroPainel = (setter, valor) => {
    setter(valor);
    setPagina(1);
  };

  const alternarColuna = (id) => {
    setColunasVisiveis((atuais) =>
      atuais.includes(id)
        ? atuais.filter((coluna) => coluna !== id)
        : [...atuais, id],
    );
  };

  const restaurarColunas = () => {
    setColunasVisiveis(COLUNAS_PADRAO);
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

    try {
      const erroAcao = await acao(vendaId);

      setMensagem(
        erroAcao
          ? { tipo: "erro", texto: `Pedido #${vendaId}: ${erroAcao}` }
          : { tipo: "sucesso", texto: `Pedido #${vendaId}: ${sucesso}` },
      );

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
    } catch {
      setMensagem({
        tipo: "erro",
        texto: `Não foi possível executar a ação no pedido #${vendaId}.`,
      });
    } finally {
      setEmAndamento(null);
    }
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
          key="entregue"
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

  const quantidadeFiltrosAtivos = [
    statusPagamento,
    statusEntrega,
    periodo,
    ordem !== "recentes",
  ].filter(Boolean).length;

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

          <div className={styles.selectWrapper}>
            <button
              type="button"
              className={styles.selectDiv}
              onClick={() =>
                setDropdownAberto(
                  dropdownAberto === "filtros" ? null : "filtros",
                )
              }
              aria-expanded={dropdownAberto === "filtros"}
            >
              <span className={styles.selectTexto}>
                Mais filtros
                {quantidadeFiltrosAtivos > 0 && ` (${quantidadeFiltrosAtivos})`}
              </span>

              <FiChevronDown
                className={`${styles.selectIcon} ${
                  dropdownAberto === "filtros" ? styles.selectIconAberto : ""
                }`}
              />
            </button>

            {dropdownAberto === "filtros" && (
              <div className={styles.painelFiltros}>
                <label className={styles.campoFiltro}>
                  <span>Ordenação</span>
                  <select
                    value={ordem}
                    onChange={(e) =>
                      alterarFiltroPainel(setOrdem, e.target.value)
                    }
                  >
                    {ORDENACOES.map((opcao) => (
                      <option key={opcao.valor} value={opcao.valor}>
                        {opcao.rotulo}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={styles.campoFiltro}>
                  <span>Pagamento</span>
                  <select
                    value={statusPagamento}
                    onChange={(e) =>
                      alterarFiltroPainel(setStatusPagamento, e.target.value)
                    }
                  >
                    {FILTROS_PAGAMENTO.map((opcao) => (
                      <option key={opcao.valor || "todos"} value={opcao.valor}>
                        {opcao.rotulo}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={styles.campoFiltro}>
                  <span>Entrega</span>
                  <select
                    value={statusEntrega}
                    onChange={(e) =>
                      alterarFiltroPainel(setStatusEntrega, e.target.value)
                    }
                  >
                    {FILTROS_ENTREGA.map((opcao) => (
                      <option key={opcao.valor || "todas"} value={opcao.valor}>
                        {opcao.rotulo}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={styles.campoFiltro}>
                  <span>Período</span>
                  <select
                    value={periodo}
                    onChange={(e) =>
                      alterarFiltroPainel(setPeriodo, e.target.value)
                    }
                  >
                    {PERIODOS.map((opcao) => (
                      <option key={opcao.valor || "todos"} value={opcao.valor}>
                        {opcao.rotulo}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            )}
          </div>
          <div className={styles.selectWrapper}>
            <button
              type="button"
              className={styles.selectDiv}
              onClick={() =>
                setDropdownAberto(
                  dropdownAberto === "colunas" ? null : "colunas",
                )
              }
              aria-expanded={dropdownAberto === "colunas"}
            >
              <span className={styles.selectTexto}>Exibição de colunas</span>

              <FiChevronDown
                className={`${styles.selectIcon} ${
                  dropdownAberto === "colunas" ? styles.selectIconAberto : ""
                }`}
              />
            </button>

            {dropdownAberto === "colunas" && (
              <div className={styles.opcoes}>
                {COLUNAS_TABELA.map((coluna) => (
                  <label key={coluna.id} className={styles.opcaoColuna}>
                    <input
                      type="checkbox"
                      checked={colunasVisiveis.includes(coluna.id)}
                      onChange={() => alternarColuna(coluna.id)}
                    />
                    {coluna.rotulo}
                  </label>
                ))}

                <div className={styles.divisorColunas} />

                <button
                  type="button"
                  className={styles.restaurarColunas}
                  onClick={restaurarColunas}
                >
                  Restaurar padrão
                </button>
              </div>
            )}
          </div>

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
            {buscaAplicada ||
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
                  {colunasVisiveis.includes("comprador") && <th>Comprador</th>}
                  {colunasVisiveis.includes("livros") && <th>Livros</th>}
                  {colunasVisiveis.includes("total") && <th>Total</th>}
                  {colunasVisiveis.includes("pagamento") && <th>Pagamento</th>}
                  {colunasVisiveis.includes("entrega") && <th>Entrega</th>}
                  {colunasVisiveis.includes("repasse") && (
                    <th>Repasse ao autor</th>
                  )}
                  <th>Ações</th>
                </tr>
              </thead>

              <tbody>
                {vendas.map((venda) => {
                  const totalLivros = (venda.itens_venda || []).reduce(
                    (acc, item) => acc + Number(item.subtotal || 0),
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

                      {colunasVisiveis.includes("comprador") && (
                        <td>{venda.users_profile?.nome || "—"}</td>
                      )}

                      {colunasVisiveis.includes("livros") && (
                        <td>
                          <ul className={styles.livros}>
                            {(venda.itens_venda || []).map((item, index) => (
                              <li key={index}>
                                <span className={styles.numero}>
                                  {item.qtd}x
                                </span>{" "}
                                {item.livros?.titulo || "Livro"}{" "}
                                <span className={styles.etiquetaMini}>
                                  {item.fisico ? "Físico" : "E-book"}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </td>
                      )}

                      {colunasVisiveis.includes("total") && (
                        <td>
                          <span className={styles.numero}>
                            {formatarPreco(venda.total)}
                          </span>
                        </td>
                      )}

                      {colunasVisiveis.includes("pagamento") && (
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
                      )}

                      {colunasVisiveis.includes("entrega") && (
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
                      )}

                      {colunasVisiveis.includes("repasse") && (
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
                      )}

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
              totalPaginas={meta.totalPages}
              paginaAtual={pagina}
              onMudarPagina={setPagina}
              totalItems={meta.totalItems}
            />
          </div>
        )}
      </div>
    </main>
  );
}
