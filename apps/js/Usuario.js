/*
nombres - string (máximo 30)
apellido - string (máximo 20)
*/

export class Usuario {
  constructor(nombres, apellido) {
    this.nombres = nombres;
    this.apellido = apellido;
  }

  nombreCompleto() {
    return `${this.nombres} ${this.apellido}`;
  }
}
