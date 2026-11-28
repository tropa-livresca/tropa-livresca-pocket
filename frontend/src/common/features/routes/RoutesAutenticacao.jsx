import { Routes, Route } from "react-router-dom";

import NotFound from "../paginasErro/pages/NotFound/NotFound";
import Login from "../autenticacao/pages/Login/Login";
import Cadastro from "../autenticacao/pages/Cadastro/Cadastro";
import EsqueceuSenha from "../autenticacao/pages/EsqueceuSenha/EsqueceuSenha";
import LoginAdmin from "../autenticacao/pages/LoginAdmin/LoginAdmin";

export default function RoutesAutenticacao() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route path="admin" element={<LoginAdmin />} />
      <Route path="cadastro" element={<Cadastro />} />
      <Route path="esqueceu-senha" element={<EsqueceuSenha />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
