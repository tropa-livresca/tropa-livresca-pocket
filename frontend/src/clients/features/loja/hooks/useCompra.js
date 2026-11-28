import { useState, useCallback } from "react";
import { apiFetch } from "../../../../common/services/api";

const lerErro = async (response, padrao) => {
  try {
    const json = await response.json();
    return json.mensagem || json.error || json.message || padrao;
  } catch {
    return padrao;
  }
};

export const useCompra = () => {
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);
  const [pedido, setPedido] = useState(null);
  const [pedidos, setPedidos] = useState([]);

  const cancelarPedido = useCallback(async (vendaId) => {
    setCarregando(true);
    setErro(null);

    try {
      const response = await apiFetch(
        `/api/v1/clients/loja/venda/${vendaId}/cancelada`,
        {
          method: "PATCH",
        },
      );

      if (!response.ok) {
        throw new Error(
          await lerErro(response, "Não foi possível cancelar o pedido."),
        );
      }

      return true;
    } catch (err) {
      setErro(err.message);
      return false;
    } finally {
      setCarregando(false);
    }
  }, []);

  const atualizarFormaPagamento = useCallback(
    async (vendaId, formaPagamento) => {
      setCarregando(true);
      setErro(null);

      try {
        const response = await apiFetch(
          `/api/v1/clients/loja/venda/${vendaId}/forma-pagamento`,
          {
            method: "PATCH",
            body: JSON.stringify({ formaPagamento }),
          },
        );

        if (!response.ok) {
          throw new Error(
            await lerErro(
              response,
              "Não foi possível atualizar a forma de pagamento.",
            ),
          );
        }

        const { venda } = await response.json();

        setPedido((atual) =>
          atual && String(atual.id) === String(vendaId)
            ? {
                ...atual,
                forma_pagamento: venda?.forma_pagamento || formaPagamento,
              }
            : atual,
        );

        return true;
      } catch (err) {
        setErro(err.message);
        return false;
      } finally {
        setCarregando(false);
      }
    },
    [],
  );

  const criarPedido = useCallback(
    async (itensCarrinho, enderecoId, modalidadeEntrega) => {
      setCarregando(true);
      setErro(null);
      try {
        const itens = itensCarrinho.map((item) => ({
          livroId: String(item.id ?? "").trim(),
          fisico: item.tipo === "Físico",
          qtd: Number(item.quantidade) || 1,
        }));

        const response = await apiFetch("/api/v1/clients/loja/venda", {
          method: "POST",
          body: JSON.stringify({ itens, enderecoId, modalidadeEntrega }),
        });

        if (!response.ok) {
          throw new Error(
            await lerErro(response, "Não foi possível criar o pedido."),
          );
        }

        const venda = await response.json();
        return venda.venda;
      } catch (err) {
        setErro(err.message);
        return null;
      } finally {
        setCarregando(false);
      }
    },
    [],
  );

  const pagarPedido = useCallback(async (vendaId) => {
    setCarregando(true);
    setErro(null);
    try {
      const response = await apiFetch(
        `/api/v1/clients/loja/status/${vendaId}`,
        { method: "PATCH" },
      );

      if (!response.ok) {
        throw new Error(
          await lerErro(response, "Não foi possível confirmar o pagamento."),
        );
      }

      return true;
    } catch (err) {
      setErro(err.message);
      return false;
    } finally {
      setCarregando(false);
    }
  }, []);

  const buscarPedido = useCallback(async (vendaId) => {
    setCarregando(true);
    setErro(null);
    try {
      const response = await apiFetch(`/api/v1/clients/loja/venda/${vendaId}`);

      if (!response.ok) {
        throw new Error(await lerErro(response, "Pedido não encontrado."));
      }

      const { venda } = await response.json();
      setPedido(venda);
      return venda;
    } catch (err) {
      setErro(err.message);
      setPedido(null);
      return null;
    } finally {
      setCarregando(false);
    }
  }, []);

  const reenviarEmailLivrosDigitais = useCallback(async (vendaId) => {
    setCarregando(true);
    setErro(null);
    try {
      const response = await apiFetch(
        `/api/v1/clients/loja/${vendaId}/reenviar-email`,
        {
          method: "POST",
        },
      );

      if (!response.ok) {
        throw new Error(
          await lerErro(
            response,
            "Não foi possível reenviar o email dos livros digitais.",
          ),
        );
      }

      const resultado = await response.json();
      return {
        sucesso: true,
        mensagem:
          resultado.resultado?.mensagem ||
          "O e-mail com os livros digitais foi enviado.",
      };
    } catch (err) {
      setErro(err.message);
      return { sucesso: false, mensagem: err.message };
    } finally {
      setCarregando(false);
    }
  }, []);

  const buscarPedidos = useCallback(
    async (
      page = 1,
      limit = 12,
      busca = "",
      statusPagamento = "",
      statusEntrega = "",
      dataInicio = "",
      dataFim = "",
      ordem = "recentes",
    ) => {
      setCarregando(true);
      setErro(null);

      try {
        const params = new URLSearchParams({
          page: String(page),
          limit: String(limit),
          busca,
          statusPagamento,
          statusEntrega,
          dataInicio,
          dataFim,
          ordem,
        });

        const response = await apiFetch(
          `/api/v1/clients/loja/historico-vendas?${params.toString()}`,
        );

        if (!response.ok) {
          throw new Error(
            await lerErro(response, "Não foi possível carregar seus pedidos."),
          );
        }

        const { vendaUsuario } = await response.json();

        setPedidos(vendaUsuario?.data || []);

        return {
          data: vendaUsuario?.data || [],
          meta: vendaUsuario?.meta || {},
        };
      } catch (err) {
        setErro(err.message);
        setPedidos([]);
        return { data: [], meta: {} };
      } finally {
        setCarregando(false);
      }
    },
    [],
  );
  return {
    carregando,
    erro,
    pedido,
    pedidos,
    atualizarFormaPagamento,
    reenviarEmailLivrosDigitais,
    cancelarPedido,
    criarPedido,
    pagarPedido,
    buscarPedido,
    buscarPedidos,
  };
};
