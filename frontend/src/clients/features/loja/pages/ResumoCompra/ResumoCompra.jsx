import { useEffect, useState } from "react";
import Popup from "../../../../components/PopUp/Popup.jsx";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { FaCheckCircle, FaTimesCircle, FaClock } from "react-icons/fa";
import DescricaoTela from "../../../../components/DescricaoTela/DescricaoTela";
import base from "../Compra/Compra.module.css";
import styles from "./ResumoCompra.module.css";
import { useCompra } from "../../hooks/useCompra";
import Carregando from "../../../../components/Carregando/Carregando";

const formatarPreco = (valor) =>
  `R$ ${Number(valor || 0)
    .toFixed(2)
    .replace(".", ",")}`;

const formatarData = (data) =>
  data ? new Date(data).toLocaleDateString("pt-BR") : "";

export default function ResumoCompra() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);

  const {
    pedido,
    cancelarPedido,
    buscarPedido,
    carregando,
    erro,
    reenviarEmailLivrosDigitais,
  } = useCompra();

  useEffect(() => {
    buscarPedido(id);
  }, [id, buscarPedido]);

  if (carregando && !pedido) {
    return <Carregando mensagem="Carregando pedido..." />;
  }

  if (!pedido) {
    return (
      <main className={base.container}>
        <section className={base.vazio}>
          <p>{erro || "Pedido não encontrado."}</p>

          <Link to="/loja" className={base.voltar}>
            <FiArrowLeft /> Voltar para a Loja
          </Link>
        </section>
      </main>
    );
  }

  const statusPagamento = String(pedido.status_pagamento || "").toLowerCase();

  const pago = statusPagamento === "pago";
  const pendente = statusPagamento === "pendente";
  const cancelado = statusPagamento === "cancelado";

  const formaPagamento = pedido.forma_pagamento || "";

  const metodosPagamento = {
    cartao: "Cartão",
    pix: "Pix",
    boleto: "Boleto",
  };

  const nomeMetodoPagamento =
    metodosPagamento[formaPagamento] || "Não informado";

  const itens = pedido.itensVenda || [];

  const totalItens = itens.reduce(
    (acc, item) => acc + Number(item.subtotal || 0),
    0,
  );

  const frete = Number(
    Math.max(0, Number(pedido.total || 0) - totalItens).toFixed(2),
  );

  const temDigital = itens.some((item) => !item.fisico);
  const endereco = pedido.endereco_entrega;

  const handleCancelarPedido = async () => {
    const sucesso = await cancelarPedido(id);

    if (sucesso) {
      setMostrarConfirmacao(false);
      await buscarPedido(id);
    }
  };

  return (
    <main className={styles.main}>
      <DescricaoTela
        titulo={
          <>
            Resumo do pedido #<span className={styles.numero}>{pedido.id}</span>
          </>
        }
        descricao={
          <>
            Feito em{" "}
            <span className={styles.numero}>{formatarData(pedido.data)}</span> ·
            acompanhe o pagamento e a entrega por aqui.
          </>
        }
      />

      <div className={base.container}>
        <div className={base.conteudo}>
          <div className={base.colunaPrincipal}>
            {pago && (
              <section className={styles.confirmacao}>
                <div className={styles.confirmacaoIcone}>
                  <FaCheckCircle />
                </div>

                <div className={styles.confirmacaoTexto}>
                  <h3>Pagamento confirmado!</h3>

                  <p>
                    O pagamento do pedido
                    <span className={styles.numero}> #{pedido.id}</span> foi
                    aprovado com sucesso.
                  </p>

                  {temDigital && (
                    <p>
                      Seu e-book será enviado para o e-mail da sua conta ou
                      baixar via biblioteca pessoal.
                    </p>
                  )}

                  <div className={styles.acoes}>
                    <button
                      className={styles.botaoPrimario}
                      type="button"
                      onClick={() => navigate("/")}
                    >
                      Voltar à página inicial
                    </button>

                    {temDigital && (
                      <>
                        <button
                          className={styles.botaoSecundario}
                          type="button"
                          onClick={() => reenviarEmailLivrosDigitais(pedido.id)}
                        >
                          Reenviar Email
                        </button>

                        <Link
                          to="/bibliotecapessoal"
                          className={styles.botaoSecundario2}
                        >
                          Biblioteca Pessoal
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              </section>
            )}

            {pendente && (
              <section className={styles.confirmacao}>
                <div className={styles.confirmacaoIcone}>
                  <FaClock />
                </div>

                <div className={styles.confirmacaoTexto}>
                  <h3>Pagamento pendente!</h3>

                  <p>
                    O pagamento do pedido
                    <span className={styles.numero}> #{pedido.id}</span> ainda
                    não foi confirmado.
                  </p>

                  <p>
                    Para concluir sua compra, realize o pagamento utilizando a
                    forma selecionada. Assim que for aprovado, o status do
                    pedido será atualizado.
                  </p>

                  <p>Pague e tenha uma boa leitura!</p>

                  <div className={styles.acoes}>
                    <Link
                      to={`/checkout/${frete.toFixed(2)}/${pedido.modalidade_entrega}`}
                      state={{
                        pedido,
                        formaPagamento,
                        frete,
                      }}
                      className={styles.botaoPrimario}
                    >
                      Continuar pagamento
                    </Link>

                    <button
                      className={`${styles.botaoMeusPedidos}`}
                      type="button"
                      onClick={() => navigate("/pedidos")}
                    >
                      Ver meus pedidos
                    </button>
                  </div>
                </div>
              </section>
            )}

            {cancelado && (
              <section className={styles.confirmacao}>
                <div className={styles.confirmacaoIcone}>
                  <FaTimesCircle />
                </div>

                <div className={styles.confirmacaoTexto}>
                  <h3>Pedido cancelado!</h3>

                  <p>
                    O pedido
                    <span className={styles.numero}> #{pedido.id}</span> foi
                    cancelado com sucesso.
                  </p>

                  <p>
                    A compra não será concluída e os itens não serão enviados.
                    Caso tenha realizado algum pagamento, entre em contato com
                    nosso suporte para obter orientações.
                  </p>

                  <p>Esperamos ter você conosco em uma próxima leitura!</p>

                  <div className={styles.acoes}>
                    <button
                      className={styles.botaoPrimario}
                      type="button"
                      onClick={() => navigate("/loja")}
                    >
                      Voltar à loja
                    </button>

                    <button
                      className={styles.botaoMeusPedidos}
                      type="button"
                      onClick={() => navigate("/pedidos")}
                    >
                      Ver meus pedidos
                    </button>
                  </div>
                </div>
              </section>
            )}
            {endereco && (
              <section className={base.cartao}>
                <h2>Entrega</h2>

                <p className={base.aviso}>
                  {endereco.rua},{" "}
                  <span className={styles.numero}>{endereco.num}</span>
                  {endereco.complemento ? ` - ${endereco.complemento}` : ""}
                  <br />
                  {endereco.bairro} · {endereco.cidade}/{endereco.estado} ·{" "}
                  <span className={styles.numero}>CEP {endereco.cep}</span>
                </p>

                <p className={styles.status}>
                  Status da entrega: <strong>{pedido.status_entrega}</strong>
                </p>
              </section>
            )}
          </div>

          <div className={styles.colunaLateral}>
            <aside className={base.resumo}>
              <h2>Resumo</h2>

              <div className={base.linha}>
                <span>Livros</span>
                <strong className={styles.numero}>
                  {formatarPreco(totalItens)}
                </strong>
              </div>

              <div className={base.linha}>
                <span>Frete</span>
                <strong className={styles.numero}>
                  {frete > 0 ? formatarPreco(frete) : "Grátis"}
                </strong>
              </div>

              <div className={`${base.linha} ${base.total}`}>
                <span>Total</span>
                <strong className={styles.numero}>
                  {formatarPreco(pedido.total)}
                </strong>
              </div>

              <div className={base.linha}>
                <span>Forma de pagamento</span>
                <strong>{nomeMetodoPagamento}</strong>
              </div>

              <p
                className={`${styles.status2} ${
                  pago
                    ? styles.pago
                    : cancelado
                      ? styles.cancelado
                      : styles.pendente
                }`}
              >
                Pagamento:{" "}
                <strong>
                  {pago ? "Pago" : cancelado ? "Cancelado" : "Pendente"}
                </strong>
              </p>

              {pendente && (
                <div className={styles.acoesPedido}>
                  <Link
                    to={`/checkout/${frete.toFixed(2)}/${pedido.modalidade_entrega}`}
                    state={{
                      pedido,
                      formaPagamento,
                      frete,
                    }}
                    className={styles.botaoPrimario2}
                  >
                    Pagar
                  </Link>

                  <button
                    type="button"
                    onClick={() => setMostrarConfirmacao(true)}
                    className={styles.cancelando}
                    disabled={carregando}
                  >
                    {carregando ? "Cancelando..." : "Cancelar pedido"}
                  </button>
                </div>
              )}

              <Link to="/pedidos" className={base.voltar}>
                <FiArrowLeft /> Ver meus pedidos
              </Link>
            </aside>

            <section className={base.cartao}>
              <h2>Itens</h2>

              <ul className={base.itens}>
                {itens.map((item) => (
                  <li key={item.id} className={base.item}>
                    <div>
                      <strong>{item.livros?.titulo || "Livro"}</strong>

                      <small>
                        {item.fisico ? "Físico" : "Digital"} ·{" "}
                        <span className={styles.numero}>
                          {item.qtd}x {formatarPreco(item.preco_unitario)}
                        </span>
                      </small>
                    </div>

                    <span className={styles.numero}>
                      {formatarPreco(item.subtotal)}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
      {mostrarConfirmacao && (
        <Popup
          tipo="confirmacao"
          mensagem="Tem certeza de que deseja cancelar este pedido? Essa ação não poderá ser desfeita."
          fechar={() => setMostrarConfirmacao(false)}
          confirmar={handleCancelarPedido}
        />
      )}
    </main>
  );
}
