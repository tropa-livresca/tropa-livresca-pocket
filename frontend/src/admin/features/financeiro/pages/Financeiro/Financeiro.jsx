import { useEffect, useState } from "react";
import { FiArrowDownLeft, FiArrowUpRight, FiChevronDown } from "react-icons/fi";
import styles from "./Financeiro.module.css";
import { useFinanceiro } from "../../hooks/useFinanceiro";
import Carregando from "../../../../components/Carregando/Carregando";
import Paginacao from "../../../../../common/components/Paginacao/Paginacao";

const LIMITE = 10;

const formatarPreco = (valor) =>
  `R$ ${Number(valor || 0)
    .toFixed(2)
    .replace(".", ",")}`;

const formatarData = (data) =>
  data ? new Date(data).toLocaleDateString("pt-BR") : "";

const nomePeriodo = {
  "": "Todo o período",
  7: (
    <>
      Últimos <span className={styles.numero}>7</span> dias
    </>
  ),
  30: (
    <>
      Últimos <span className={styles.numero}>30</span> dias
    </>
  ),
  90: (
    <>
      Últimos <span className={styles.numero}>90</span> dias
    </>
  ),
  ano: "Este ano",
};

const destacarNumeros = (texto, classe) =>
  String(texto || "")
    .split(/(#\d+)/g)
    .map((parte, i) =>
      /^#\d+$/.test(parte) ? (
        <span key={i} className={classe}>
          {parte}
        </span>
      ) : (
        parte
      ),
    );

export default function Financeiro() {
  const { dados, carregando, erro, buscarFinanceiro } = useFinanceiro();

  const [periodo, setPeriodo] = useState("");
  const [periodoAberto, setPeriodoAberto] = useState(false);
  const [pagina, setPagina] = useState(1);

  useEffect(() => {
    buscarFinanceiro();
  }, [buscarFinanceiro]);

  const extrato = dados?.extrato || [];

  const extratoFiltrado = extrato.filter((mov) => {
    if (!periodo) return true;

    const dataMovimentacao = new Date(mov.data);

    if (Number.isNaN(dataMovimentacao.getTime())) return false;

    const hoje = new Date();
    const inicio = new Date(hoje);

    if (periodo === "7") inicio.setDate(hoje.getDate() - 7);
    if (periodo === "30") inicio.setDate(hoje.getDate() - 30);
    if (periodo === "90") inicio.setDate(hoje.getDate() - 90);

    if (periodo === "ano") {
      inicio.setMonth(0, 1);
      inicio.setHours(0, 0, 0, 0);
    }

    return dataMovimentacao >= inicio && dataMovimentacao <= hoje;
  });

  const totalPaginas = Math.ceil(extratoFiltrado.length / LIMITE);

  const movimentacoesPaginadas = extratoFiltrado.slice(
    (pagina - 1) * LIMITE,
    pagina * LIMITE,
  );

  const selecionarPeriodo = (valor) => {
    setPeriodo(valor);
    setPagina(1);
    setPeriodoAberto(false);
  };

  return (
    <main className={styles.mainContainer}>
      <div className={styles.topo}>
        <h1 className={styles.titulo}>Financeiro</h1>
        <p>
          Vendas da loja e repasses de direitos autorais. Cada venda é dividida
          em <span className={styles.numero}>30%</span> para o autor e{" "}
          <span className={styles.numero}>70%</span> para a plataforma.
        </p>
      </div>

      <div className={styles.container}>
        {carregando && !dados ? (
          <Carregando mensagem="Carregando financeiro..." />
        ) : erro ? (
          <p className={styles.erro}>{erro}</p>
        ) : (
          <>
            <div className={styles.cartoes}>
              <div className={styles.cartaoResumo}>
                <span>Total vendido</span>
                <strong>{formatarPreco(dados.totalVendas)}</strong>
                <small>Livros vendidos com repasse autorizado</small>
              </div>

              <div className={styles.cartaoResumo}>
                <span>Repassado aos autores</span>
                <strong>{formatarPreco(dados.totalRepassado)}</strong>
                <small>
                  <small className={styles.numero}>30%</small> de cada venda
                </small>
              </div>

              <div className={`${styles.cartaoResumo} ${styles.destaque}`}>
                <span>Saldo da plataforma</span>
                <strong>{formatarPreco(dados.saldoTotalCaixa)}</strong>
                <small>
                  <small className={styles.numero}>70%</small> de cada venda
                </small>
              </div>
            </div>

            <section className={styles.cartao}>
              <div className={styles.cabecalhoExtrato}>
                <div>
                  <h2 className={styles.subtitulo}>Extrato da plataforma</h2>
                  <p className={styles.descricaoExtrato}>
                    Acompanhe o extrato da plataforma.
                  </p>
                </div>

                <div className={styles.selectCustom}>
                  <button
                    type="button"
                    className={styles.selectBotao}
                    onClick={() => setPeriodoAberto(!periodoAberto)}
                  >
                    <span>{nomePeriodo[periodo]}</span>
                    <FiChevronDown
                      className={periodoAberto ? styles.iconeAberto : ""}
                    />
                  </button>

                  {periodoAberto && (
                    <div className={styles.opcoes}>
                      {["", "7", "30", "90", "ano"].map((valor) => (
                        <button
                          key={valor}
                          type="button"
                          className={`${styles.opcao} ${
                            periodo === valor ? styles.opcaoSelecionada : ""
                          }`}
                          onClick={() => selecionarPeriodo(valor)}
                        >
                          {nomePeriodo[valor]}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {extratoFiltrado.length === 0 ? (
                <p className={styles.vazio}>
                  {extrato.length === 0
                    ? "Nenhuma movimentação ainda. Autorize um repasse em E-commerce → Gerenciar Pedidos."
                    : "Nenhuma movimentação encontrada para o período selecionado."}
                </p>
              ) : (
                <>
                  <ul className={styles.extrato}>
                    {movimentacoesPaginadas.map((mov) => {
                      const entrada = mov.tipo === "entrada";

                      return (
                        <li key={mov.id} className={styles.movimentacao}>
                          <span
                            className={`${styles.icone} ${
                              entrada ? styles.iconeEntrada : styles.iconeSaida
                            }`}
                          >
                            {entrada ? <FiArrowDownLeft /> : <FiArrowUpRight />}
                          </span>

                          <div className={styles.descricao}>
                            <strong>
                              {entrada ? "Venda" : "Repasse ao autor"}
                              {mov.fk_vendas_id ? (
                                <span className={styles.numero}>
                                  {" "}
                                  · Pedido #{mov.fk_vendas_id}
                                </span>
                              ) : (
                                ""
                              )}
                            </strong>

                            <small>
                              <span className={styles.numero}>
                                {formatarData(mov.data)}
                              </span>{" "}
                              · {destacarNumeros(mov.descricao, styles.numero)}
                            </small>
                          </div>

                          <strong
                            className={
                              entrada ? styles.valorEntrada : styles.valorSaida
                            }
                          >
                            {entrada ? "+" : "−"} {formatarPreco(mov.valor)}
                          </strong>
                        </li>
                      );
                    })}
                  </ul>

                  <Paginacao
                    totalPaginas={totalPaginas}
                    paginaAtual={pagina}
                    onMudarPagina={setPagina}
                    totalItems={extratoFiltrado.length}
                  />
                </>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
