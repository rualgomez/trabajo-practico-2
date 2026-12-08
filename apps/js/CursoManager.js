import { Curso } from "./Curso.js";

export class CursoManager {
  constructor(oferta) {
    this.oferta = oferta;
    this.cursos = [];
    this.nextId = 1;
  }

  buscarPorId(id) {
    return this.cursos.find((c) => c.id === id);
  }

  /* Buscar la inscripción a un curso por su nombre */
  buscarPorNombre(nombre) {
    return this.cursos.find((c) => c.nombre === nombre);
  }

  /* Verificar si el estudiante ya está inscripto en alguna instancia del curso */
  estaInscripto(nombre) {
    return this.cursos.some((c) => c.nombre === nombre);
  }

  /* Inscribir al estudiante en una instancia de un curso */
  inscribir(curso, instancia) {
    if (this.estaInscripto(curso.nombre)) {
      throw new Error(
        `Ya estás inscripto en ${curso.nombre}. No podés elegir las dos fechas del mismo curso`,
      );
    }

    const inscripcion = new Curso(
      this.nextId,
      instancia.codigo,
      curso.nombre,
      curso.profesor,
      instancia.fechaInicio,
      instancia.horario,
    );
    this.cursos.push(inscripcion);
    this.nextId = this.nextId + 1;
  }

  /* Obtener la otra instancia (fecha) del mismo curso */
  obtenerOtraInstancia(id) {
    const inscripcion = this.buscarPorId(id);

    if (!inscripcion) {
      throw new Error(`No se encontró el curso con id ${id}`);
    }

    const curso = this.oferta.find((c) => c.nombre === inscripcion.nombre);
    return curso.instancias.find((i) => i.codigo !== inscripcion.codigo);
  }

  /* Editar la fecha: pasar a la otra instancia del mismo curso */
  cambiarFecha(id) {
    const inscripcion = this.buscarPorId(id);
    const otra = this.obtenerOtraInstancia(id);

    inscripcion.codigo = otra.codigo;
    inscripcion.fechaInicio = otra.fechaInicio;
    inscripcion.horario = otra.horario;
  }

  /* Borrar un curso */
  eliminar(id) {
    this.cursos = this.cursos.filter((c) => c.id !== id);
  }

  /* Obtener los cursos ordenados por fecha de comienzo */
  obtenerOrdenadosPorFecha() {
    return [...this.cursos].sort((a, b) =>
      a.fechaInicio.localeCompare(b.fechaInicio),
    );
  }
}
