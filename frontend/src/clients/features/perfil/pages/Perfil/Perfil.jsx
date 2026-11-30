import { useEffect } from "react";
import { usePerfil } from "../../hooks/usePerfil";
import styles from "./Perfil.module.css";
import Input from "../../../../../common/components/Input/Input";
import { useEndereco } from "../../hooks/useEndereco";
import { useDadosBancarios } from "../../hooks/useDadosBancarios";
import { Link } from "react-router-dom";
import Popup from "../../../../components/PopUp/Popup";
import Carregando from "../../../../components/Carregando/Carregando";
import {
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaImage,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Perfil() {
  const {
    popup,
    fecharPopup,
    getPerfil,
    nome,
    telefone,
    descricao,
    redesSociais,
    previewUrl,
    carregando,
    editando,
    sobrenome,
    setSobrenome,
    setNome,
    setTelefone,
    setDescricao,
    setEditando,
    handleFileChange,
    handleRemoverImagem,
    handleRedeChange,
    handleCancelar,
    updatePerfil,
  } = usePerfil();

  const { dadosBancarios, buscarDadosBancarios } = useDadosBancarios();
  const { endereco, BuscarEnderecoPrincipal } = useEndereco();

  useEffect(() => {
    BuscarEnderecoPrincipal();
  }, [BuscarEnderecoPrincipal]);

  useEffect(() => {
    buscarDadosBancarios();
  }, []);

  useEffect(() => {
    getPerfil();
  }, [getPerfil]);

  if (carregando) {
    return <Carregando />;
  }

  const aplicarMascaraTelefone = (valor) => {
    if (!valor) return "";

    // Remove tudo que não for dígito
    let numeros = valor.replace(/\D/g, "");

    // Limita a 11 dígitos (DDD + 9 dígitos)
    numeros = numeros.slice(0, 11);

    // Aplica a formatação de acordo com a quantidade de números
    if (numeros.length <= 10) {
      // Formato fixo: (11) 1234-5678
      return numeros
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{4})(\d)/, "$1-$2");
    } else {
      // Formato celular: (11) 91234-5678
      return numeros
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updatePerfil();
  };

  return (
    <main>
      <div className={styles.topo}>
        <h1 className={styles.titulo}>Meu Perfil</h1>
        <p>
          Gerencie suas informações pessoais, redes sociais e foto de perfil.
        </p>
      </div>

      <div className={styles.container}>
        <section className={styles.containerperfil}>
          <div className={styles.perfilesq}>
            <div className={styles.fotocontainer}>
              {previewUrl ? (
                <img src={previewUrl} alt="Perfil" className={styles.foto} />
              ) : (
                <div className={styles.semFoto}>
                  <FaUserCircle />
                </div>
              )}
            </div>

            <h2>
              {nome || "Seu Nome"}
              {sobrenome}
            </h2>

            <div className={styles.linha}></div>

            <p className={styles.descricaoPerfil}>
              {descricao || "Adicione uma descrição sobre você."}
            </p>

            <div className={styles.contatos}>
              <span>
                <FaEnvelope />
                {redesSociais.email || "email@email.com"}
              </span>

              <span className={styles.telefone}>
                <FaPhone />
                {aplicarMascaraTelefone(telefone) || "(00) 00000-0000"}
              </span>
            </div>

            <div className={styles.redes}>
              <span>
                <FaInstagram />
              </span>

              <span>
                <FaFacebookF />
              </span>

              <span>
                <FaLinkedinIn />
              </span>
            </div>

            <button
              type="button"
              className={styles.botaoEditar}
              onClick={() => setEditando(true)}
            >
              Editar informações
            </button>
          </div>

          <form
            className={`${styles.formulario} ${!editando ? styles.formularioBloqueado : ""}`}
            onSubmit={handleSubmit}
          >
            <section>
              <h3>Informações pessoais</h3>
              <p className={styles.subtitulo}>
                Como as pessoas irão te encontrar.
              </p>

              <div className={styles.inputs}>
                <div>
                  <label>Nome</label>
                  <Input
                    placeholder="Inserir nome"
                    value={nome}
                    disabled={!editando}
                    className={styles.inputmodificado}
                    handleOnChange={(e) => setNome(e.target.value)}
                  />
                </div>

                <div>
                  <label>Sobrenome</label>
                  <Input
                    placeholder="Inserir sobrenome"
                    value={sobrenome}
                    disabled={!editando}
                    className={styles.inputmodificado}
                    handleOnChange={(e) => setSobrenome(e.target.value)}
                  />
                </div>

                <div>
                  <label>Telefone</label>
                  <Input
                    placeholder="Inserir telefone"
                    value={telefone}
                    disabled={!editando}
                    maxLength={15}
                    className={styles.inputmodificado}
                    id={styles.telefone}
                    handleOnChange={(e) =>
                      setTelefone(aplicarMascaraTelefone(e.target.value))
                    }
                  />
                </div>

                <div>
                  <label>E-mail para contato</label>
                  <Input
                    placeholder=" Inserir e-mail"
                    type="email"
                    value={redesSociais.email}
                    disabled={!editando}
                    className={styles.inputmodificado}
                    handleOnChange={(e) =>
                      handleRedeChange("email", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className={styles.campo}>
                <label>Descrição</label>

                <textarea
                  disabled={!editando}
                  placeholder=" Inserir descrição"
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                />
              </div>
            </section>

            <section>
              <h3>Redes sociais</h3>

              <p className={styles.subtitulo}>
                Adicione apenas o nome de usuário.
              </p>

              <div className={styles.inputs2}>
                <div>
                  <label>Instagram</label>
                  <Input
                    placeholder="Inserir instagram"
                    value={redesSociais.instagram}
                    disabled={!editando}
                    className={styles.inputmodificado}
                    handleOnChange={(e) =>
                      handleRedeChange("instagram", e.target.value)
                    }
                  />
                </div>

                <div>
                  <label>Facebook</label>
                  <Input
                    placeholder="Inserir facebook"
                    value={redesSociais.facebook}
                    disabled={!editando}
                    className={styles.inputmodificado}
                    handleOnChange={(e) =>
                      handleRedeChange("facebook", e.target.value)
                    }
                  />
                </div>

                <div>
                  <label>LinkedIn</label>
                  <Input
                    placeholder="Inserir linkedin"
                    value={redesSociais.linkedin}
                    disabled={!editando}
                    className={styles.inputmodificado}
                    handleOnChange={(e) =>
                      handleRedeChange("linkedin", e.target.value)
                    }
                  />
                </div>
              </div>
            </section>

            <section>
              <h3>Endereço</h3>

              <p className={styles.subtitulo}>Seu endereço principal.</p>

              {endereco ? (
                <div
                  className={`${styles.enderecoFormulario} ${!editando ? styles.enderecoDesabilitado : ""}`}
                >
                  <div className={styles.enderecoInfo}>
                    <FaMapMarkerAlt />

                    <span className={styles.david}>
                      {endereco.rua || ""}
                      {endereco.rua && ", "}

                      <span className={styles.numero}>
                        {endereco.num || "S/N"}
                      </span>

                      {endereco.bairro && ` - ${endereco.bairro}`}
                      {endereco.cidade && ` - ${endereco.cidade}`}
                      {endereco.estado && `/${endereco.estado}`}
                    </span>
                  </div>

                  <Link to="/perfil/endereco" className={styles.linkEndereco}>
                    Alterar endereço
                  </Link>
                </div>
              ) : (
                <div
                  className={`${styles.enderecoFormulario} ${!editando ? styles.enderecoDesabilitado : ""}`}
                >
                  <div className={styles.semEndereco}>
                    <FaMapMarkerAlt />

                    <span className={styles.david}>
                      Nenhum endereço cadastrado.
                    </span>
                  </div>

                  <Link to="/perfil/endereco" className={styles.linkEndereco}>
                    Cadastrar endereço
                  </Link>
                </div>
              )}
            </section>

            <section>
              <h3>Dados Bancários</h3>

              <p className={styles.subtitulo}>
                Informações da sua conta bancária.
              </p>

              {dadosBancarios ? (
                <div
                  className={`${styles.dadosBancariosResumo} ${!editando ? styles.dadosBancariosDesabilitado : ""}`}
                >
                  <div>
                    <label>CPF</label>
                    <p>{dadosBancarios.CPF}</p>
                  </div>

                  <div>
                    <label>Nome completo</label>
                    <p>{dadosBancarios.nome_completo}</p>
                  </div>

                  <div>
                    <label>Banco</label>
                    <p>{dadosBancarios.numero_banco}</p>
                  </div>

                  <div>
                    <label>Agência</label>
                    <p>{dadosBancarios.numero_agencia}</p>
                  </div>

                  <div>
                    <label>Conta</label>
                    <p>{dadosBancarios.numero_conta}</p>
                  </div>

                  <div>
                    <label>Tipo de conta</label>
                    <p>
                      {dadosBancarios.tipo_conta === "corrente"
                        ? "Conta corrente"
                        : dadosBancarios.tipo_conta === "poupanca"
                          ? "Conta poupança"
                          : dadosBancarios.tipo_conta}
                    </p>
                  </div>
                </div>
              ) : (
                <p className={styles.subtitulo}>Insira seus dados bancários.</p>
              )}

              <Link
                to="/perfil/dadosbancarios"
                className={`${styles.linkDados} ${!editando ? styles.linkDadosDesabilitado : ""}`}
                onClick={(e) => {
                  if (!editando) e.preventDefault();
                }}
              >
                Alterar dados
              </Link>
            </section>

            <section>
              <h3>Foto de perfil</h3>

              <p className={styles.subtitulo}>JPG ou JPEG, até 5MB.</p>

              <div className={styles.containerFotoBotoes}>
                <label
                  className={`${styles.carregar} ${!editando ? styles.carregardesabilitado : ""}`}
                >
                  <FaImage className={styles.carregarsvg} />

                  <span>
                    Selecionar imagem
                    <span id={styles.clique}>
                      Clique para escolher um arquivo
                    </span>
                  </span>

                  <input
                    type="file"
                    name="imagem"
                    hidden
                    disabled={!editando}
                    accept="image/jpg, image/jpeg"
                    onChange={handleFileChange}
                  />
                </label>

                {previewUrl && (
                  <button
                    type="button"
                    disabled={!editando}
                    className={styles.removerFoto}
                    onClick={handleRemoverImagem}
                  >
                    Remover Foto
                  </button>
                )}
              </div>
            </section>

            <div className={styles.acoes}>
              <button
                type="button"
                disabled={!editando}
                className={styles.cancelar}
                onClick={handleCancelar}
              >
                Cancelar
              </button>

              <button
                type="submit"
                disabled={!editando}
                className={styles.atualizar}
              >
                Atualizar Perfil
              </button>
            </div>
          </form>
        </section>
      </div>

      {popup && (
        <Popup
          tipo={popup.tipo}
          mensagem={popup.mensagem}
          fechar={fecharPopup}
        />
      )}
    </main>
  );
}
