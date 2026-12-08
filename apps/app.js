import { CursoManager } from "./js/CursoManager.js";
import { CursoUi } from "./js/CursoUi.js";
import { LoginManager } from "./js/LoginManager.js";
import { ofertaCursos } from "./js/ofertaCursos.js";

const loginManager = new LoginManager();
const usuario = loginManager.obtenerUsuario();

// Si no inició sesión, vuelve al login
if (!usuario) {
  window.location.href = "./login.html";
} else {
  const manager = new CursoManager(ofertaCursos);
  const cursoUi = new CursoUi(manager);

  cursoUi.inputEstudiante.value = usuario.nombreCompleto();
  cursoUi.render();

  document.getElementById("cerrarSesion").addEventListener("click", () => {
    loginManager.cerrarSesion();
    window.location.href = "./login.html";
  });
}
