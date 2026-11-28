import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import {
  FaBookOpen,
  FaCalendarAlt,
  FaUsers,
  FaLanguage,
  FaShoppingCart,
  FaTruck,
  FaUndo,
  FaShieldAlt,
} from "react-icons/fa";

import { useLivrosLoja } from "../../hooks/useLivrosLoja";
import { apiFetch } from "../../../../../common/services/api";
import { useCarrinho } from "../../hooks/useCarrinho";
import { useAvaliacoes } from "../../hooks/useAvaliacoes";
import ResumoAvaliacao from "../../components/Avaliacao/ResumoAvaliacao";
import AbasLivro from "../../components/AbasLivro/AbasLivro";
import { useEndereco } from "../../../perfil/hooks/useEndereco";
import Carregando from "../../../../components/Carregando/Carregando";
import useAuth from "../../../../../common/hooks/useAuth";
import Modal from "../../../../../common/components/Modal/Modal";
import modalStyles from "../../../../../common/components/Modal/Modal.module.css";
import styles from "./ProdutoById.module.css";

export default function ProdutoById() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { signed, loading: authCarregando } = useAuth();

  const { autor, colaboradores, livro, buscarLivroById, carregando } =
    useLivrosLoja();

  const { BuscarEnderecoPrincipal } = useEndereco();
  const { itens, adicionarItem } = useCarrinho();

  const [formatoEscolhido, setFormato] = useState(null);
  const [qtd, setQtd] = useState(1);
  const [, setAdicionado] = useState(false);
  const [solicitandoLogin, setSolicitandoLogin] = useState(false);
  const [modalCarrinho, setModalCarrinho] = useState(false);
  const [statusPedidoDigital, setStatusPedidoDigital] = useState(null);
  const [verificandoCompra, setVerificandoCompra] = useState(false);
  const [erroVerificacaoCompra, setErroVerificacaoCompra] = useState(false);

  const avaliacoes = useAvaliacoes();
  const { resumo, buscarResumo } = avaliacoes;

  useEffect(() => {
    buscarResumo(id);
  }, [id, buscarResumo]);

  useEffect(() => {
    if (id) {
      buscarLivroById(id);
    }
  }, [id, buscarLivroById]);

  useEffect(() => {
    if (signed && !authCarregando) {
      BuscarEnderecoPrincipal();
    }
  }, [signed, authCarregando, BuscarEnderecoPrincipal]);

  const handleContinuarComprando = () => {
    setModalCarrinho(false);
    navigate("/loja");
  };

  useEffect(() => {
    let ativo = true;

    setStatusPedidoDigital(null);
    setErroVerificacaoCompra(false);

    if (!signed || authCarregando || !id) {
      setVerificandoCompra(false);

      return () => {
        ativo = false;
      };
    }

    const verificarPedido = async () => {
      setVerificandoCompra(true);

      try {
        const response = await apiFetch(
          `/api/v1/clients/loja/livro-digital/${id}/verificar`,
        );

        if (!response.ok) {
          throw new Error("Não foi possível verificar o pedido.");
        }

        const resultado = await response.json();

        if (ativo) {
          setStatusPedidoDigital(resultado.statusPagamento);
        }
      } catch (erro) {
        console.error("Erro ao verificar pedido digital:", erro);

        if (ativo) {
          setErroVerificacaoCompra(true);
        }
      } finally {
        if (ativo) {
          setVerificandoCompra(false);
        }
      }
    };

    verificarPedido();

    return () => {
      ativo = false;
    };
  }, [id, signed, authCarregando]);

  const livroDigitalNoCarrinho = itens.some(
    (item) => String(item.id) === String(id) && item.tipo === "Digital",
  );

  if (carregando) {
    return <Carregando mensagem="Carregando livro..." />;
  }

  if (!livro) {
    return <p className={styles.naoEncontrado}>Livro não encontrado.</p>;
  }

  const formatarData = (data) => {
    if (!data) return "";

    const dataConvertida = new Date(data);

    if (Number.isNaN(dataConvertida.getTime())) {
      return "";
    }

    return dataConvertida.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const capaFrente = livro.capa?.frente;

  const formatarPreco = (valor) => {
    return Number(valor || 0)
      .toFixed(2)
      .replace(".", ",");
  };

  const temFisico = Number(livro.preco_fisico) > 0;
  const temDigital = Number(livro.preco_digital) > 0;

  const formato =
    formatoEscolhido || (temFisico ? "Físico" : temDigital ? "Digital" : null);

  const precoAtual =
    formato === "Físico" ? livro.preco_fisico : livro.preco_digital;

  const escolherFormato = (novoFormato) => {
    setFormato(novoFormato);
    setAdicionado(false);
  };

  const handleAdicionarCarrinho = () => {
    if (authCarregando || verificandoCompra) return;

    if (!signed) {
      setSolicitandoLogin(true);
      return;
    }

    if (!formato) return;

    if (
      formato === "Digital" &&
      (statusPedidoDigital === "Pago" ||
        statusPedidoDigital === "Pendente" ||
        erroVerificacaoCompra)
    ) {
      return;
    }

    if (formato === "Digital" && livroDigitalNoCarrinho) {
      navigate("/carrinho");
      return;
    }

    adicionarItem({
      id,
      titulo: livro.titulo,
      autor: autor?.nome || "Autor desconhecido",
      capa: capaFrente,
      preco: Number(precoAtual),
      tipo: formato,
      quantidade: formato === "Físico" ? qtd : 1,
    });

    setAdicionado(true);
    setModalCarrinho(true);
  };

  return (
    <main className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.capaContainer}>
          {capaFrente ? (
            <img
              className={styles.foto}
              src={capaFrente}
              alt={`Capa do livro ${livro.titulo}`}
            />
          ) : (
            <div className={styles.semfoto}>Sem foto</div>
          )}
        </div>

        <div className={styles.heroinfo}>
          <h1 className={styles.titulo}>{livro.titulo}</h1>

          {livro.subtitulo && (
            <h2 className={styles.subtitulo}>{livro.subtitulo}</h2>
          )}

          <div className={styles.infoTopo}>
            {livro.genero && (
              <span className={styles.genero}>{livro.genero}</span>
            )}

            <ResumoAvaliacao media={resumo.media} total={resumo.total} />

            {livro.idioma && (
              <div className={styles.tags}>
                <span>{livro.idioma || "Não informado"}</span>
              </div>
            )}
          </div>

          <div className={styles.informacoes}>
            {autor && (
              <Link
                to={`/autores/${autor.id}`}
                className={`${styles.informacaoAutor} ${styles.linkAutor}`}
              >
                {autor.imagem ? (
                  <img
                    className={styles.fotoAutor}
                    src={autor.imagem}
                    alt={`Foto de ${autor.nome}`}
                  />
                ) : (
                  <div className={styles.semFotoAutor}>Sem foto</div>
                )}

                <div className={styles.autorDados}>
                  <strong>Autor</strong>
                  <p>{autor.nome}</p>
                </div>
              </Link>
            )}

            <div className={styles.informacao}>
              <div className={styles.iconeInformacao}>
                <FaBookOpen />
              </div>
              <div>
                <strong>Publicado por</strong>
                <p>{autor?.nome || "Autor desconhecido"}</p>
              </div>
            </div>

            <div className={styles.informacao}>
              <div className={styles.iconeInformacao}>
                <FaCalendarAlt />
              </div>
              <div>
                <strong>Data de publicação</strong>
                <p className={styles.numero}>
                  {formatarData(livro.data_de_publicacao)}
                </p>
              </div>
            </div>

            <div className={styles.informacao}>
              <div className={styles.iconeInformacao}>
                <FaUsers />
              </div>
              <div>
                <strong>Categoria</strong>
                <p>{livro.categoria || "Não informado"}</p>
              </div>
            </div>

            <div className={styles.informacao}>
              <div className={styles.iconeInformacao}>
                <FaLanguage />
              </div>
              <div>
                <strong>Idioma</strong>
                <p>{livro.idioma || "Não informado"}</p>
              </div>
            </div>

            {colaboradores?.map((colaborador, index) => (
              <div
                className={styles.informacao}
                key={`${colaborador.nome}-${index}`}
              >
                <div className={styles.iconeInformacao}>
                  <FaUsers />
                </div>
                <div>
                  <strong>Colaborador(a)</strong>
                  <p>
                    {colaborador.nome} {colaborador.sobrenome} (
                    {colaborador.funcao || "Colaborador"})
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.conteudo}>
        <div className={styles.conteudoPrincipal}>
          <AbasLivro
            livroId={id}
            descricao={livro.descricao}
            autor={autor}
            avaliacoes={avaliacoes}
          />
        </div>

        <aside className={styles.compra}>
          {formato ? (
            <>
              <div className={styles.formatos}>
                {temFisico && (
                  <button
                    type="button"
                    className={`${styles.formato} ${
                      formato === "Físico" ? styles.formatoAtivo : ""
                    }`}
                    onClick={() => escolherFormato("Físico")}
                  >
                    <span>Físico</span>
                    <strong className={styles.numero}>
                      R$ {formatarPreco(livro.preco_fisico)}
                    </strong>
                  </button>
                )}

                {temDigital && (
                  <button
                    type="button"
                    className={`${styles.formato} ${
                      formato === "Digital" ? styles.formatoAtivo : ""
                    }`}
                    onClick={() => escolherFormato("Digital")}
                  >
                    <span>E-book</span>
                    <strong className={styles.numero}>
                      R$ {formatarPreco(livro.preco_digital)}
                    </strong>
                  </button>
                )}
              </div>

              <div className={styles.preco}>
                <span className={styles.numero}>
                  R$ {formatarPreco(precoAtual)}
                </span>
              </div>

              {formato === "Físico" && (
                <label className={styles.quantidade}>
                  Quantidade
                  <input
                    type="number"
                    className={styles.numero}
                    min="1"
                    max="99"
                    value={qtd}
                    onChange={(e) => {
                      setQtd(
                        Math.min(99, Math.max(1, Number(e.target.value) || 1)),
                      );
                      setAdicionado(false);
                    }}
                  />
                </label>
              )}

              {statusPedidoDigital === "Pago" && (
                <div className={styles.avisoLivroComprado} role="status">
                  <p>Você já comprou a versão digital deste livro.</p>
                </div>
              )}

              {statusPedidoDigital === "Pendente" && formato === "Digital" && (
                <div className={styles.avisoLivroComprado} role="status">
                  <p>
                    Você já possui um pedido pendente deste livro digital.
                    Finalize ou cancele-o antes de outra compra.
                  </p>
                </div>
              )}

              {erroVerificacaoCompra && (
                <p className={styles.avisoVerificacao} role="alert">
                  Não foi possível verificar seus pedidos. Tente novamente mais
                  tarde.
                </p>
              )}

              {statusPedidoDigital === "Pago" && formato === "Digital" ? (
                <Link to="/bibliotecapessoal" className={styles.btnCarrinho}>
                  Acessar biblioteca pessoal
                </Link>
              ) : statusPedidoDigital === "Pendente" &&
                formato === "Digital" ? (
                <button type="button" className={styles.btnCarrinho} disabled>
                  Pedido digital pendente
                </button>
              ) : livroDigitalNoCarrinho && formato === "Digital" ? (
                <Link to="/carrinho" className={styles.btnCarrinho}>
                  Livro já está no carrinho
                </Link>
              ) : (
                <button
                  type="button"
                  className={styles.btnCarrinho}
                  onClick={handleAdicionarCarrinho}
                  disabled={
                    verificandoCompra ||
                    (erroVerificacaoCompra && formato === "Digital")
                  }
                >
                  <FaShoppingCart />
                  {verificandoCompra
                    ? "Verificando pedido..."
                    : "Adicionar ao carrinho"}
                </button>
              )}
            </>
          ) : (
            <p className={styles.indisponivel}>
              Este livro ainda não está à venda.
            </p>
          )}

          <div className={styles.divisor}></div>

          <div className={styles.beneficio}>
            <FaTruck />
            <span>Entrega para todo o Brasil e Envio imediato via e-mail</span>
          </div>

          <div className={styles.beneficio}>
            <FaShieldAlt />
            <span>
              Compra <span className={styles.numero}>100%</span> segura
            </span>
          </div>

          <div className={styles.beneficio}>
            <FaUndo />
            <span>
              Troca e devolução em até <span className={styles.numero}>7</span>{" "}
              dias
            </span>
          </div>
        </aside>
      </section>

      {modalCarrinho && (
        <Modal
          title="Produto adicionado!"
          description="Seu livro foi adicionado ao carrinho com sucesso."
          onClose={() => setModalCarrinho(false)}
        >
          <div className={modalStyles.acoes}>
            <button
              type="button"
              className={modalStyles.botao}
              onClick={() => {
                setModalCarrinho(false);
                navigate("/carrinho");
              }}
            >
              Ir para o carrinho
            </button>

            <button
              type="button"
              className={`${modalStyles.botao} ${modalStyles.botaoSecundario}`}
              onClick={handleContinuarComprando}
            >
              Continuar comprando
            </button>
          </div>
        </Modal>
      )}

      {solicitandoLogin && (
        <Modal
          title="Acesse sua conta"
          description="Entre ou crie uma conta para adicionar este livro ao carrinho."
          onClose={() => setSolicitandoLogin(false)}
        >
          <div className={modalStyles.acoes}>
            <button
              type="button"
              className={modalStyles.botao}
              onClick={() =>
                navigate("/auth/login", { state: { from: location } })
              }
            >
              Login
            </button>

            <button
              type="button"
              className={`${modalStyles.botao} ${modalStyles.botaoSecundario}`}
              onClick={() =>
                navigate("/auth/cadastro", { state: { from: location } })
              }
            >
              Cadastre-se
            </button>

            <button
              type="button"
              className={`${modalStyles.botao} ${modalStyles.botaoSecundario}`}
              onClick={() => setSolicitandoLogin(false)}
            >
              Agora não
            </button>
          </div>
        </Modal>
      )}
    </main>
  );
}
