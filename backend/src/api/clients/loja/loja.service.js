import { LojaModel } from "../../common/models/loja.model.js";
import { EnderecoModel } from "../../common/models/endereco.model.js";
import { error, errorUsuarioId } from "../../common/utils/error.js";

const MAX_QTD_POR_ITEM = 99;

const arredondar = (valor) => Math.round(valor * 100) / 100;
export class LojaService {
  static async buscarBibliotecaPessoal({
    userId,
    page = 1,
    limit = 12,
    busca = "",
    filtro = "",
    ordem = "",
    categoria = "",
    idioma = "",
    livroId = "",
  }) {
    if (!userId) errorUsuarioId();

    const biblioteca = await LojaModel.buscarBibliotecaPessoal({
      userId,
      page,
      limit,
      busca,
      filtro,
      ordem,
      categoria,
      idioma,
      livroId,
    });
    const livros = biblioteca.data.map((item) => ({
      ...item.livros,
      compraId: item.vendas.id,
      dataCompra: item.vendas.data,
    }));

    return {
      livros,
      meta: {
        page,
        limit,
        totalItems: biblioteca.count,
        totalPages: Math.ceil(biblioteca.count / limit),
      },
    };
  }

  static async baixarLivroDigital(livroId, usuarioId) {
    if (!usuarioId) errorUsuarioId();

    if (!livroId || typeof livroId !== "string") {
      error(400, "Identificador do livro inválido.");
    }

    return LojaModel.baixarLivroDigital(livroId, usuarioId);
  }

  static async verificarPedidoLivroDigital(usuarioId, livroId) {
    if (!usuarioId) errorUsuarioId();

    if (!livroId || !String(livroId).trim()) {
      error(400, "Identificador do livro inválido.");
    }

    const statusPagamento = await LojaModel.verificarPedidoLivroDigital(
      usuarioId,
      String(livroId).trim(),
    );

    return {
      possuiPedido: Boolean(statusPagamento),
      statusPagamento,
    };
  }

  static async buscarLivros({
    page = 1,
    limit = 12,
    busca = "",
    filtro = "",
    ordem = "",
    categoria = "",
    idioma = "",
  }) {
    const livrosTropa = await LojaModel.buscarComFiltros({
      page,
      limit,
      busca,
      filtro,
      ordem,
      categoria,
      idioma,
    });

    if (livrosTropa.error) {
      throw livrosTropa.error;
    }

    const totalItems = livrosTropa.count;

    const totalPagesTropa = Math.ceil(livrosTropa.count / limit);

    return {
      data: livrosTropa.data,
      meta: {
        page,
        limit,
        totalItems,
        totalPages: totalPagesTropa,
      },
    };
  }

  static async buscarLivroById(id) {
    if (!id) {
      const erroId = new Error("Id não informadao.");
      erroId.statusCode = 400;
      throw erroId;
    }

    const livro = await LojaModel.buscarLivroById(id);

    if (livro.error) {
      throw livro.error;
    }

    return livro;
  }

  static async consultarVenda(vendaId, usuarioId) {
    if (!usuarioId) errorUsuarioId();
    if (!vendaId) error(400, "Id da venda não informado.");

    const venda = await LojaModel.consultarVenda(vendaId);
    if (venda.fk_user_profile_id !== usuarioId)
      error(404, "Venda não encontrada.");

    return venda;
  }

  static async atualizarFormaPagamento(vendaId, usuarioId, formaPagamento) {
    if (!usuarioId) errorUsuarioId();

    if (!vendaId) {
      error(400, "Id da venda não informado.");
    }

    const formasPermitidas = ["cartao", "pix", "boleto"];

    if (!formasPermitidas.includes(formaPagamento)) {
      error(400, "Forma de pagamento inválida.");
    }

    const venda = await LojaService.consultarVenda(vendaId, usuarioId);

    if (String(venda.status_pagamento || "").toLowerCase() !== "pendente") {
      error(
        409,
        "A forma de pagamento só pode ser alterada em pedidos pendentes.",
      );
    }

    return LojaModel.atualizarFormaPagamento(
      vendaId,
      usuarioId,
      formaPagamento,
    );
  }

  static async realizarVenda(
    usuarioId,
    { itens, enderecoId, modalidadeEntrega },
  ) {
    if (!usuarioId) errorUsuarioId();

    const modalidade = modalidadeEntrega?.toLowerCase();

    if (!["pac", "sedex", "digital"].includes(modalidade)) {
      error(400, "Modalidade de entrega inválida.");
    }

    if (!Array.isArray(itens) || itens.length === 0) {
      error(400, "Não há como realizar compra sem itens da venda.");
    }

    const itensNormalizados = itens.map((item) => {
      const livroId = String(item.livroId ?? "").trim();
      const fisico = item.fisico === true;
      const qtd = fisico ? Number(item.qtd) : 1;

      if (!livroId) {
        error(400, "Livro inválido no carrinho.");
      }

      if (!Number.isInteger(qtd) || qtd < 1 || qtd > MAX_QTD_POR_ITEM) {
        error(400, "Quantidade inválida no carrinho.");
      }

      return { livroId, fisico, qtd };
    });

    const livroIds = [...new Set(itensNormalizados.map((i) => i.livroId))];

    const livros = await LojaModel.buscarLivrosParaVenda(livroIds);

    const livrosPorId = new Map(
      livros.map((livro) => [String(livro.id), livro]),
    );

    const itensVenda = itensNormalizados.map(({ livroId, fisico, qtd }) => {
      const livro = livrosPorId.get(String(livroId));

      if (!livro) {
        error(400, "Um dos livros do carrinho não está disponível.");
      }

      const precoUnitario = Number(
        fisico ? livro.preco_fisico : livro.preco_digital,
      );

      if (!(precoUnitario > 0)) {
        error(400, `"${livro.titulo}" não está à venda neste formato.`);
      }

      return {
        fk_livros_itens_id: livroId,
        fisico,
        qtd,
        preco_unitario: precoUnitario,
        subtotal: arredondar(precoUnitario * qtd),
      };
    });

    // Identifica os livros digitais do pedido.
    const livrosDigitais = itensVenda
      .filter((item) => !item.fisico)
      .map((item) => String(item.fk_livros_itens_id));

    // Impede a inclusão duplicada do mesmo livro digital no carrinho.
    if (new Set(livrosDigitais).size !== livrosDigitais.length) {
      error(409, "O carrinho contém livros digitais duplicados.");
    }

    // Verifica pedidos pendentes e compras já pagas do usuário.
    if (livrosDigitais.length > 0) {
      await LojaModel.validarLivrosDigitaisDuplicados(
        usuarioId,
        livrosDigitais,
      );
    }

    const itensFisicos = itensVenda.filter((item) => item.fisico);
    const possuiLivroFisico = itensFisicos.length > 0;

    // Valida a modalidade conforme os formatos presentes no pedido.
    if (possuiLivroFisico && modalidade === "digital") {
      error(400, "Selecione PAC ou SEDEX para os livros físicos.");
    }

    if (!possuiLivroFisico && modalidade !== "digital") {
      error(400, "Pedidos somente digitais não possuem frete.");
    }

    let enderecoEntrega = null;
    let frete = 0;

    if (possuiLivroFisico) {
      if (!enderecoId) {
        error(400, "Informe o endereço de entrega.");
      }

      const endereco = await LojaService._buscarEnderecoDoUsuario(
        enderecoId,
        usuarioId,
      );

      enderecoEntrega = {
        rua: endereco.rua,
        num: endereco.num,
        complemento: endereco.complemento,
        bairro: endereco.bairro,
        cidade: endereco.cidade,
        estado: endereco.estado,
        cep: endereco.cep,
        pais: endereco.pais,
      };

      const opcoesFrete = await LojaModel.calcularFretePrazo(
        usuarioId,
        itensFisicos.map((item) => ({
          tipo: "Físico",
          quantidade: item.qtd,
        })),
      );

      const modalidadeSelecionada = modalidade === "pac" ? "PAC" : "SEDEX";

      const freteSelecionado = opcoesFrete.find(
        (opcao) => opcao.modalidade === modalidadeSelecionada,
      );

      if (!freteSelecionado) {
        error(
          400,
          "Não foi possível calcular a modalidade de entrega selecionada.",
        );
      }

      frete = Number(freteSelecionado.preco);

      if (!Number.isFinite(frete) || frete < 0) {
        error(400, "Valor de frete inválido.");
      }
    }

    const totalItens = itensVenda.reduce((acc, item) => acc + item.subtotal, 0);

    const total = arredondar(totalItens + frete);

    const dadosVenda = {
      fk_user_profile_id: usuarioId,
      endereco_entrega: enderecoEntrega,
      modalidade_entrega: modalidade,
      total,
      data: new Date().toISOString(),
      status_pagamento: "Pendente",
      status_entrega: possuiLivroFisico ? "Pendente" : "Não se aplica",
    };

    const venda = await LojaModel.realizarVenda(dadosVenda, itensVenda);

    return {
      id: venda.id,
      total,
      frete,
      modalidade_entrega: modalidade,
    };
  }

  static async cancelarPedido(vendaId, usuarioId) {
    if (!usuarioId) errorUsuarioId();

    return await LojaModel.cancelarPedido(vendaId);
  }

  static async reenviarEmailLivrosDigitais(vendaId, usuarioId, usuarioEmail) {
    if (!vendaId) error(400, "Id da venda não informado.");
    if (!usuarioEmail) error(400, "Email do usuário não informado.");
    if (!usuarioId) errorUsuarioId();

    try {
      const envio = await LojaModel.reenviarEmailLivrosDigitais(
        vendaId,
        usuarioId,
        usuarioEmail,
      );

      if (envio?.error) {
        throw envio.error;
      }

      return envio;
    } catch (erro) {
      console.error("[LojaService] Falha ao reenviar e-mail:", {
        vendaId,
        message: erro?.message,
        code: erro?.code,
        statusCode: erro?.statusCode,
        stack: erro?.stack,
      });

      throw erro;
    }
  }

  static async _buscarEnderecoDoUsuario(enderecoId, usuarioId) {
    try {
      const { data } = await EnderecoModel.BuscarEnderecoById(
        enderecoId,
        usuarioId,
      );
      if (data) return data;
    } catch {
      // .single() falha quando o endereço não existe ou é de outro usuário.
    }
    error(400, "Endereço de entrega inválido.");
  }

  static async buscarHistoricoVendasUsuario(
    usuarioId,
    page = 1,
    limit = 12,
    busca = "",
    statusPagamento = "",
    statusEntrega = "",
    dataInicio = "",
    dataFim = "",
    ordem = "recentes",
  ) {
    if (!usuarioId) errorUsuarioId();

    const buscaVendas = await LojaModel.buscarHistoricoVendasUsuario({
      usuarioId,
      page,
      limit,
      busca,
      statusPagamento,
      statusEntrega,
      dataInicio,
      dataFim,
      ordem,
    });

    if (buscaVendas.error) throw buscaVendas.error;

    return buscaVendas;
  }

  static async buscarNumeroVendasLivro(livroId) {
    if (!livroId) error(400, "Id do livro não informado.");

    const numeroVendas = await LojaModel.buscarNumeroVendasLivro(livroId);

    if (numeroVendas.error) throw numeroVendas.error;

    return numeroVendas;
  }

  static async calcularFretePrazo(userId, itensVenda) {
    if (!userId) error(400, "id do usuario de envio não informado.");

    if (!itensVenda)
      error(400, "Itens da Venda não informados para o cálculo do frete.");

    const frete = await LojaModel.calcularFretePrazo(userId, itensVenda);

    if (frete.error) throw frete.error;

    return frete;
  }

  static async mudarStatusPagamento(vendaId, usuario) {
    if (!vendaId) error(400, "Id da venda não informado.");

    const venda = await LojaService.consultarVenda(vendaId, usuario?.id);

    if (venda.status_pagamento === "Pago")
      error(409, "Esta venda já foi paga.");

    return LojaModel.mudarStatusPagamento(vendaId, usuario.email);
  }
}
