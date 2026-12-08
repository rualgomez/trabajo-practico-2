export class LoginUi {
  constructor(manager) {
    this.manager = manager;

    this.form = document.getElementById("formLogin");
    this.inputNombres = document.getElementById("nombres");
    this.inputApellido = document.getElementById("apellido");
    this.inputLogin = document.getElementById("login");

    this.form.addEventListener("submit", (evento) => this.handleIngresar(evento));

    // Al escribir, se borra el error de ese campo
    [this.inputNombres, this.inputApellido, this.inputLogin].forEach((input) => {
      input.addEventListener("input", () => this.limpiarError(input));
    });
  }

  handleIngresar(evento) {
    evento.preventDefault();

    const nombres = this.inputNombres.value.trim();
    const apellido = this.inputApellido.value.trim();
    const login = this.inputLogin.value.trim();

    const errorNombres = this.manager.validarTexto(nombres, "Nombres", 30);
    const errorApellido = this.manager.validarTexto(apellido, "Apellido", 20);
    const errorLogin = this.manager.validarLogin(login);

    this.mostrarResultado(this.inputNombres, errorNombres);
    this.mostrarResultado(this.inputApellido, errorApellido);
    this.mostrarResultado(this.inputLogin, errorLogin);

    if (errorNombres || errorApellido || errorLogin) {
      return;
    }

    this.manager.iniciarSesion(nombres, apellido);
    window.location.href = "./index.html";
  }

  mostrarResultado(input, mensaje) {
    const feedback = document.getElementById(`error-${input.id}`);

    if (mensaje) {
      input.classList.add("is-invalid");
      feedback.textContent = mensaje;
    } else {
      this.limpiarError(input);
    }
  }

  limpiarError(input) {
    input.classList.remove("is-invalid");
    document.getElementById(`error-${input.id}`).textContent = "";
  }
}
