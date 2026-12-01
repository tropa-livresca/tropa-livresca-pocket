import { useState, useCallback } from "react";
import { apiFetch } from "../../../../common/services/api";

const extrairDadosBancarios = (resposta) =>
  resposta?.dadosBancarios ??
  resposta?.dados ??
  resposta?.conta ??
  resposta?.contaAlterada ??
  resposta ??
  null;

const lerResposta = async (resposta, mensagemErro) => {
  const dados = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    throw new Error(mensagemErro);
  }

  return dados;
};

export const useDadosBancarios = (mostrarPopup) => {
  const [dadosBancarios, setDadosBancarios] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  const buscarDadosBancarios = useCallback(async () => {
    setCarregando(true);
    setErro("");

    try {
      const res = await apiFetch(
        "/api/v1/clients/movimentacoes/dados-bancarios",
        {
          method: "GET",
        },
      );

      const json = await lerResposta(
        res,
        "Não foi possível carregar os dados bancários.",
      );

      setDadosBancarios(extrairDadosBancarios(json));
    } catch (err) {
      console.error("Problema ao buscar os dados bancários:", err);

      const mensagem = "Não foi possível carregar os dados bancários.";

      setErro(mensagem);
      mostrarPopup("erro", mensagem);
    } finally {
      setCarregando(false);
    }
  }, [mostrarPopup]);

  const criarConta = useCallback(
    async (
      CPF = "",
      nomeCompleto = "",
      numeroBanco = "",
      numeroAgencia = "",
      numeroConta = "",
      tipoConta = "",
    ) => {
      setCarregando(true);
      setErro("");

      try {
        const res = await apiFetch("/api/v1/clients/movimentacoes", {
          method: "POST",
          body: JSON.stringify({
            CPF,
            nomeCompleto,
            numeroBanco,
            numeroAgencia,
            numeroConta,
            tipoConta,
          }),
        });

        const json = await lerResposta(
          res,
          "Não foi possível cadastrar os dados bancários.",
        );

        setDadosBancarios(extrairDadosBancarios(json));

        mostrarPopup("sucesso", "Dados bancários cadastrados com sucesso!");
      } catch (err) {
        console.error("Problema ao criar a conta:", err);

        const mensagem = "Não foi possível cadastrar os dados bancários.";

        setErro(mensagem);
        mostrarPopup("erro", mensagem);
        throw new Error(mensagem, { cause: err });
      } finally {
        setCarregando(false);
      }
    },
    [mostrarPopup],
  );

  const alterarDadosConta = useCallback(
    async (
      CPF = "",
      nomeCompleto = "",
      numeroBanco = "",
      numeroAgencia = "",
      numeroConta = "",
      tipoConta = "",
    ) => {
      setCarregando(true);
      setErro("");

      try {
        const res = await apiFetch("/api/v1/clients/movimentacoes", {
          method: "PUT",
          body: JSON.stringify({
            CPF,
            nomeCompleto,
            numeroBanco,
            numeroAgencia,
            numeroConta,
            tipoConta,
          }),
        });

        const json = await lerResposta(
          res,
          "Não foi possível alterar os dados bancários.",
        );

        setDadosBancarios(extrairDadosBancarios(json));

        mostrarPopup("sucesso", "Dados bancários alterados com sucesso!");
      } catch (err) {
        console.error("Problema ao alterar os dados da conta:", err);

        const mensagem = "Não foi possível alterar os dados bancários.";

        setErro(mensagem);
        mostrarPopup("erro", mensagem);
        throw new Error(mensagem, { cause: err });
      } finally {
        setCarregando(false);
      }
    },
    [mostrarPopup],
  );

  const solicitarSaque = useCallback(
    async (valorSaque) => {
      setCarregando(true);
      setErro("");

      try {
        const res = await apiFetch("/api/v1/clients/movimentacoes", {
          method: "PATCH",
          body: JSON.stringify({ valorSaque }),
        });

        const json = await lerResposta(
          res,
          "Não foi possível solicitar o saque.",
        );

        mostrarPopup("sucesso", "Solicitação de saque realizada com sucesso!");

        return json;
      } catch (err) {
        console.error("Problema ao solicitar saque:", err);

        const mensagem = "Não foi possível solicitar o saque.";

        setErro(mensagem);
        mostrarPopup("erro", mensagem);
        throw new Error(mensagem, { cause: err });
      } finally {
        setCarregando(false);
      }
    },
    [mostrarPopup],
  );

  return {
    criarConta,
    alterarDadosConta,
    buscarDadosBancarios,
    solicitarSaque,
    carregando,
    dadosBancarios,
    erro,
  };
};
