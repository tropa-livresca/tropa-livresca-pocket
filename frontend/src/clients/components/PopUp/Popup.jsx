import styles from "./Popup.module.css";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaTimes,
  FaExclamationTriangle,
} from "react-icons/fa";

export default function Popup({ tipo, mensagem, fechar, confirmar }) {
  const sucesso = tipo === "sucesso";
  const confirmacao = tipo === "confirmacao";

  return (
    <div className={styles.container}>
      <div
        className={`${styles.popup} ${
          sucesso
            ? styles.sucesso
            : confirmacao
              ? styles.confirmacao
              : styles.erro
        }`}
      >
        <button className={styles.fechar} onClick={fechar} type="button">
          <FaTimes />
        </button>

        <div className={styles.icone}>
          {sucesso ? (
            <FaCheckCircle />
          ) : confirmacao ? (
            <FaExclamationTriangle />
          ) : (
            <FaTimesCircle />
          )}
        </div>

        <h3>
          {sucesso ? "Sucesso!" : confirmacao ? "Confirmar ação" : "Erro!"}
        </h3>

        <p>{mensagem}</p>

        {confirmacao ? (
          <div className={styles.acoes}>
            <button
              className={styles.btnCancelar}
              onClick={fechar}
              type="button"
            >
              Não, voltar
            </button>

            <button
              className={styles.btnConfirmar}
              onClick={confirmar}
              type="button"
            >
              Sim, cancelar pedido
            </button>
          </div>
        ) : (
          <button className={styles.btnOk} onClick={fechar} type="button">
            OK
          </button>
        )}
      </div>
    </div>
  );
}
