import { useEffect, useState } from "react";
import { useNavigate, Link, useParams, useLocation } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import styles from "./Pagamento.module.css";
import DescricaoTela from "../../../../components/DescricaoTela/DescricaoTela";
import BotaoComprar from "../../components/BotaoComprar/BotaoComprar";
import { useCarrinho } from "../../hooks/useCarrinho";
import { useCompra } from "../../hooks/useCompra";
import { useEndereco } from "../../../perfil/hooks/useEndereco";

const formatarPreco = (valor) =>
  `R$ ${Number(valor || 0)
    .toFixed(2)
    .replace(".", ",")}`;

export default function Pagamento() {
  const { frete, mod } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const { itens, valorSubtotal, limparCarrinho } = useCarrinho();
  const { enderecos = [], BuscarEnderecos } = useEndereco();
  const { criarPedido, atualizarFormaPagamento, carregando, erro } =
    useCompra();

  const pedidoInicial = location.state?.pedido || null;

  const [pedido, setPedido] = useState(pedidoInicial);
  const [enderecoEscolhido, setEnderecoId] = useState(null);

  const [formaPagamento, setFormaPagamento] = useState(
    location.state?.formaPagamento || pedidoInicial?.forma_pagamento || "",
  );

  const modalidadeEntrega = pedido?.modalidade_entrega || mod || "";

  const valorFrete = Number(
    Number(location.state?.frete ?? pedido?.frete ?? frete ?? 0).toFixed(2),
  );

  const itensDoPedido = pedido?.itensVenda || [];

  const temFisico =
    itensDoPedido.length > 0
      ? itensDoPedido.some((item) => item.fisico)
      : itens.some((item) => item.tipo === "Físico");

  const subtotal = pedido
    ? Number(pedido.total || 0) - valorFrete
    : Number(valorSubtotal || 0);

  const precoTotal = pedido
    ? Number(pedido.total || 0)
    : subtotal + (temFisico ? valorFrete : 0);

  useEffect(() => {
    if (temFisico) BuscarEnderecos();
  }, [temFisico, BuscarEnderecos]);

  const enderecoPadrao = enderecos.find((e) => e.principal) || enderecos[0];
  const enderecoId = enderecoEscolhido ?? enderecoPadrao?.id ?? null;

  const handleConfirmar = async () => {
    if (!formaPagamento || carregando) return;
    if (temFisico && !enderecoId && !pedido) return;

    let vendaCriada = pedido;

    if (!vendaCriada?.id) {
      vendaCriada = await criarPedido(
        itens,
        temFisico ? enderecoId : null,
        modalidadeEntrega,
      );

      if (!vendaCriada?.id) return;

      setPedido(vendaCriada);
      limparCarrinho();
    }

    const sucesso = await atualizarFormaPagamento(
      vendaCriada.id,
      formaPagamento,
    );

    if (!sucesso) return;

    const pedidoAtualizado = {
      ...vendaCriada,
      modalidade_entrega: modalidadeEntrega,
      forma_pagamento: formaPagamento,
    };

    setPedido(pedidoAtualizado);

    navigate(`/pagamento/${formaPagamento}`, {
      state: {
        pedido: pedidoAtualizado,
        formaPagamento,
        frete: valorFrete,
      },
    });
  };

  const produtos =
    itensDoPedido.length > 0
      ? itensDoPedido.map((item) => ({
          id: item.id,
          tipo: item.fisico ? "Físico" : "Digital",
          titulo: item.livros?.titulo || "Livro",
          autor: item.livros?.users_profile
            ? `${item.livros.users_profile.nome || ""} ${item.livros.users_profile.sobrenome || ""}`.trim()
            : "",
          capa: item.livros?.capa?.frente || null,
          preco: Number(item.preco_unitario || 0),
          quantidade: Number(item.qtd || 0),
        }))
      : itens;

  if (itens.length === 0 && !pedido) {
    return (
      <main className={styles.container}>
        <section className={styles.vazio}>
          <p>Seu carrinho está vazio.</p>
          <Link to="/loja" className={styles.voltar}>
            <FiArrowLeft /> Voltar para a Loja
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main>
      <DescricaoTela
        titulo="Finalizar compra"
        descricao={
          pedido
            ? "Pedido criado. Confirme o pagamento para concluir."
            : "Confira seus produtos, escolha o endereço, o frete e a forma de pagamento."
        }
      />

      <div className={styles.container}>
        <section className={styles.produtos}>
          <div className={styles.tituloSecao}>
            <span>Itens da compra</span>
          </div>

          <div className={styles.cabecalhoProdutos}>
            <span>Produto</span>
            <span>Tipo</span>
            <span>Preço</span>
            <span>Frete</span>
            <span>Quantidade</span>
            <span>Subtotal</span>
          </div>

          {produtos.map((item, index) => {
            const primeiroFisico = produtos.findIndex(
              (produto) => produto.tipo === "Físico",
            );

            return (
              <div
                className={styles.itemProduto}
                key={`${item.id}-${item.tipo}`}
              >
                <div className={styles.produto}>
                  <div className={styles.capa}>
                    {item.capa ? (
                      <img src={item.capa} alt={`Capa de ${item.titulo}`} />
                    ) : (
                      <span>Livro</span>
                    )}
                  </div>

                  <div className={styles.infoProduto}>
                    <strong>{item.titulo}</strong>
                    <span>{item.autor || "Autor não informado"}</span>
                  </div>
                </div>

                <span
                  className={`${styles.tipoLivro} ${
                    item.tipo === "Físico"
                      ? styles.tipoFisico
                      : styles.tipoDigital
                  }`}
                >
                  {item.tipo}
                </span>

                <span className={styles.numero}>
                  {formatarPreco(item.preco)}
                </span>

                <span className={styles.numero}>
                  {item.tipo !== "Físico"
                    ? "Grátis"
                    : index === primeiroFisico
                      ? valorFrete > 0
                        ? formatarPreco(valorFrete)
                        : "Grátis"
                      : "—"}
                </span>

                <span className={styles.quantidade}>{item.quantidade}</span>

                <span className={styles.numero}>
                  {formatarPreco(
                    Number(item.preco || 0) * Number(item.quantidade || 0),
                  )}
                </span>
              </div>
            );
          })}
        </section>

        <div className={styles.checkout}>
          <div className={styles.colunaEsquerda}>
            {produtos.some((item) => item.tipo !== "Físico") && (
              <section className={styles.card}>
                <div className={styles.tituloCard1}>
                  <div>
                    <strong>Entrega digital</strong>
                    <span>
                      Após a confirmação, o e-book ficará disponível conforme as
                      regras da sua conta.
                    </span>
                  </div>
                </div>
              </section>
            )}

            {temFisico && (
              <section className={styles.card}>
                <div className={styles.tituloCard}>
                  <div>
                    <strong>Endereço de entrega</strong>
                    <span>
                      Escolha o endereço onde deseja receber seu pedido.
                    </span>
                  </div>
                  <Link to="/perfil/endereco" className={styles.button}>
                    + Novo endereço
                  </Link>
                </div>

                {enderecos.length === 0 ? (
                  <p className={styles.aviso}>
                    Você ainda não tem endereço cadastrado.{" "}
                    <Link to="/perfil/endereco">Cadastrar endereço</Link>
                  </p>
                ) : (
                  <div className={styles.listaEnderecos}>
                    {enderecos.map((endereco) => (
                      <label className={styles.endereco} key={endereco.id}>
                        <input
                          type="radio"
                          name="endereco"
                          value={endereco.id}
                          checked={enderecoId === endereco.id}
                          onChange={() => setEnderecoId(endereco.id)}
                          disabled={!!pedido}
                        />
                        <div className={styles.dadosEndereco}>
                          <strong>
                            {endereco.principal
                              ? "Endereço principal"
                              : "Endereço"}
                          </strong>
                          <span>
                            {endereco.rua},{" "}
                            <span className={styles.numero2}>
                              {endereco.num}
                            </span>
                            {endereco.complemento
                              ? ` - ${endereco.complemento}`
                              : ""}
                          </span>
                          <span>{endereco.bairro}</span>
                          <span>
                            {endereco.cidade} - {endereco.estado}
                          </span>
                          <span>
                            CEP:
                            <span className={styles.numero2}>
                              {" "}
                              {endereco.cep}
                            </span>
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                )}
              </section>
            )}

            {temFisico && (
              <section className={styles.card}>
                <div className={styles.tituloCard}>
                  <div>
                    <strong>Forma de envio</strong>
                    <span>Modalidade de entrega selecionada.</span>
                  </div>
                </div>

                <p className={styles.aviso}>
                  {modalidadeEntrega === "pac"
                    ? "Correios — PAC"
                    : modalidadeEntrega === "sedex"
                      ? "Correios — SEDEX"
                      : "Modalidade de entrega não identificada."}
                </p>
              </section>
            )}
          </div>

          <div className={styles.colunaDireita}>
            <section className={styles.card}>
              <div className={styles.tituloCard}>
                <div>
                  <strong>Forma de pagamento</strong>
                  <span>Escolha uma opção para continuar.</span>
                </div>
              </div>

              <div className={styles.formasPagamento}>
                {[
                  {
                    value: "cartao",
                    titulo: "Cartão",
                    descricao: "Crédito ou débito",
                  },
                  {
                    value: "pix",
                    titulo: "Pix",
                    descricao: "Pagamento via Pix",
                  },
                  {
                    value: "boleto",
                    titulo: "Boleto bancário",
                    descricao: "Pagamento com código de barras",
                  },
                ].map((forma) => (
                  <label
                    key={forma.value}
                    className={`${styles.formaPagamento} ${
                      formaPagamento === forma.value ? styles.selecionado : ""
                    }`}
                  >
                    <input
                      type="radio"
                      name="pagamento"
                      value={forma.value}
                      checked={formaPagamento === forma.value}
                      onChange={(e) => setFormaPagamento(e.target.value)}
                      disabled={carregando}
                    />

                    <div>
                      <strong>{forma.titulo}</strong>
                      <span>{forma.descricao}</span>
                    </div>
                  </label>
                ))}
              </div>
            </section>

            <section className={styles.resumo}>
              <div className={styles.tituloResumo}>
                <strong>Resumo da compra</strong>
              </div>
              <div className={styles.valores}>
                <div>
                  <span>Subtotal</span>
                  <strong className={styles.numero}>
                    {formatarPreco(subtotal)}
                  </strong>
                </div>

                <div>
                  <span>Frete</span>
                  <strong className={styles.numero}>
                    {!temFisico || valorFrete <= 0
                      ? "Grátis"
                      : formatarPreco(valorFrete)}
                  </strong>
                </div>

                <div className={styles.total}>
                  <span>Total</span>
                  <strong className={styles.numero}>
                    {formatarPreco(precoTotal)}
                  </strong>
                </div>
              </div>
              <BotaoComprar
                pedido={pedido}
                handleConfirmar={handleConfirmar}
                carregando={carregando}
                temFisico={temFisico}
                enderecoId={enderecoId}
                formaPagamento={formaPagamento}
                sempreConfirmar
                className={styles.botaoFinalizar}
              />
              <span className={styles.seguro}>
                Compra demonstrativa: nenhuma cobrança real é feita.
              </span>
              {erro && <p className={styles.erro}>{erro}</p>}
              {!pedido && (
                <div className={styles.dvd}>
                  <Link to="/carrinho" className={styles.voltar}>
                    <FiArrowLeft /> Voltar ao carrinho
                  </Link>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
