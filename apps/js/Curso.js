/*
id - number
codigo - string (instancia elegida)
nombre - string
profesor - string
fechaInicio - string (formato aaaa-mm-dd)
horario - string
*/

export class Curso {
  constructor(id, codigo, nombre, profesor, fechaInicio, horario) {
    this.id = id;
    this.codigo = codigo;
    this.nombre = nombre;
    this.profesor = profesor;
    this.fechaInicio = fechaInicio;
    this.horario = horario;
  }
}
