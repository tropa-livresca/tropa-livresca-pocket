import express from "express";
import { checkAuth } from "../../common/middlewares/auth.middleware.js";
import { LojaController } from "./loja.controller.js";

const router = express.Router();
router.patch(
  "/venda/:id/forma-pagamento",
  checkAuth,
  LojaController.atualizarFormaPagamento,
);
router.get("/", LojaController.buscarLivros);

router.get("/frete", checkAuth, LojaController.calcularFretePrazo);
router.get(
  "/historico-vendas",
  checkAuth,
  LojaController.buscarHistoricoVendasUsuario,
);
router.get("/numero-vendas/:id", LojaController.buscarNumeroVendasLivro);

router.get("/venda/:id", checkAuth, LojaController.consultarVenda);
router.get(
  "/bibliotecapessoal",
  checkAuth,
  LojaController.buscarBibliotecaPessoal,
);

router.get(
  "/bibliotecapessoal/:livroId/download",
  checkAuth,
  LojaController.baixarLivroDigital,
);

router.patch("/venda/:id/cancelada", checkAuth, LojaController.cancelarPedido);

router.get(
  "/livro-digital/:livroId/verificar",
  checkAuth,
  LojaController.verificarPedidoLivroDigital,
);

router.post(
  "/:vendaId/reenviar-email",
  checkAuth,
  LojaController.reenviarEmailLivrosDigitais,
);

router.get("/:id", LojaController.buscarLivroById);

router.patch("/status/:id", checkAuth, LojaController.mudarStatusPagamento);

router.post("/venda", checkAuth, LojaController.realizarVenda);

export default router;
