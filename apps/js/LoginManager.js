import { Usuario } from "./Usuario.js";

const LOGIN_VALIDO = "ragacademia";
const CLAVE_SESION = "usuarioLogueado";
const SOLO_TEXTO = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]+$/;

export class LoginManager {
  /* Devuelve el mensaje de error del campo, o "" si es válido */
  validarTexto(valor, nombreCampo, maximo) {
    if (!valor) {
      return "Campo obligatorio a ser completado!";
    }
    if (!SOLO_TEXTO.test(valor)) {
      return `El campo ${nombreCampo} solo admite texto (letras y espacios)`;
    }
    if (valor.length > maximo) {
      return `El campo ${nombreCampo} admite como máximo ${maximo} caracteres`;
    }
    return "";
  }

  validarLogin(valor) {
    if (!valor) {
      return "Campo obligatorio a ser completado!";
    }
    if (valor !== LOGIN_VALIDO) {
      return "El login ingresado es incorrecto";
    }
    return "";
  }

  /* Guardar el usuario para usarlo en la página de cursos */
  iniciarSesion(nombres, apellido) {
    const usuario = new Usuario(nombres, apellido);
    try {
      sessionStorage.setItem(CLAVE_SESION, JSON.stringify(usuario));
    } catch (error) {
      console.error("No se pudo guardar la sesión", error);
    }
    return usuario;
  }

  obtenerUsuario() {
    try {
      const datos = JSON.parse(sessionStorage.getItem(CLAVE_SESION));
      return datos ? new Usuario(datos.nombres, datos.apellido) : null;
    } catch (error) {
      return null;
    }
  }

  cerrarSesion() {
    try {
      sessionStorage.removeItem(CLAVE_SESION);
    } catch (error) {
      console.error("No se pudo cerrar la sesión", error);
    }
  }
}
