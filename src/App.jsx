import { useState } from "react";

import Perfil from "./components/Perfil";
// import Formulario from "./components/Formulario";
import ReposList from "./components/Repolist";

function App() {
  const [formularioEstaVisivel, setFormularioEstaVisivel] = useState(false);
  const [nomeUsuario, setNomeUsuario] = useState('')

  return(
    <>
      <h1>Busca de usuários no GitHub</h1><br />
      <p>Veja os repositórios de um usuário rapidamente</p><br />
      <label htmlFor="user">Insira aqui o nome de usuário: </label>
      <input type="text" name="user" onBlur={(e) => setNomeUsuario(e.target.value)} />

      {nomeUsuario.length > 4 && (
        <>
          <Perfil nomeUsuario={nomeUsuario} />
          <ReposList nomeUsuario={nomeUsuario} />
        </>
      )}
      
      {/* {formularioEstaVisivel && (
        <Formulario />
      )} */}

      {/* <button onClick={() => setFormularioEstaVisivel(!formularioEstaVisivel)} type="button">toggle form</button> */}
      {/* Comentários dentro do return devem estar entre chaves */}
    </ >
    ) // O retorno html deve sempre estar encapsulado (em uma div por exemplo)
}

export default App
