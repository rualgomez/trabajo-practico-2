export class CursoUi {
  constructor(manager) {
    this.manager = manager;

    this.inputEstudiante = document.getElementById("nombreEstudiante");
    this.contenedorOferta = document.getElementById("ofertaCursos");
    this.listado = document.getElementById("listadoCursos");
    this.resumenEstudiante = document.getElementById("resumenEstudiante");
    this.resumenCursos = document.getElementById("resumenCursos");

    this.inputEstudiante.addEventListener("input", () => this.renderResumen());
  }

  handleConfirmar(curso, instancia) {
    try {
      this.manager.inscribir(curso, instancia);
    } catch (error) {
      alert(error.message);
      return;
    }

    this.render();
  }

  handleCambiarFecha(inscripcion) {
    const otra = this.manager.obtenerOtraInstancia(inscripcion.id);
    const mensaje = `¿Cambiar ${inscripcion.nombre} al ${this.formatearFecha(otra.fechaInicio)}, de ${otra.horario} hs?`;

    if (!confirm(mensaje)) {
      return;
    }

    this.manager.cambiarFecha(inscripcion.id);
    this.render();
  }

  handleEliminar(inscripcion) {
    if (!confirm(`¿Seguro que querés borrar el curso ${inscripcion.nombre}?`)) {
      return;
    }

    this.manager.eliminar(inscripcion.id);
    this.render();
  }

  render() {
    this.renderOferta();
    this.renderListado();
    this.renderResumen();
  }

  /* Cards de la oferta: dos por cada curso */
  renderOferta() {
    this.contenedorOferta.innerHTML = "";

    this.manager.oferta.forEach((curso) => {
      //Insertar el bloque del curso con sus dos cards
      this.contenedorOferta.append(this.crearBloqueCurso(curso));
    });
  }

  renderListado() {
    this.listado.innerHTML = "";

    if (this.manager.cursos.length === 0) {
      const vacio = document.createElement("li");
      vacio.className = "list-group-item text-muted";
      vacio.textContent = "Todavía no confirmaste ningún curso";
      this.listado.append(vacio);
    }

    this.manager.obtenerOrdenadosPorFecha().forEach((inscripcion) => {
      //Insertar nodo del curso
      this.listado.append(this.crearItem(inscripcion));
    });
  }

  renderResumen() {
    const estudiante = this.inputEstudiante.value.trim() || "Estudiante";
    const cantidad = this.manager.cursos.length;

    this.resumenEstudiante.textContent = `${estudiante} quedó inscripto en ${cantidad} ${cantidad === 1 ? "curso" : "cursos"}`;

    this.resumenCursos.innerHTML = "";
    this.manager.obtenerOrdenadosPorFecha().forEach((inscripcion) => {
      const item = document.createElement("li");
      item.textContent = `${inscripcion.nombre} con ${inscripcion.profesor}: comienza el ${this.formatearFecha(inscripcion.fechaInicio)}, de ${inscripcion.horario} hs`;
      this.resumenCursos.append(item);
    });
  }

  crearBloqueCurso(curso) {
    const columna = document.createElement("div");
    columna.className = "col-lg-6";

    const bloque = document.createElement("div");
    bloque.className = "card p-3 shadow h-100";

    const titulo = document.createElement("h3");
    titulo.className = "h5 mb-0";
    titulo.textContent = curso.nombre;

    const profesor = document.createElement("p");
    profesor.className = "text-muted mb-3";
    profesor.textContent = `Profesor: ${curso.profesor}`;

    const fila = document.createElement("div");
    fila.className = "row g-3";

    const inscripcion = this.manager.buscarPorNombre(curso.nombre);

    curso.instancias.forEach((instancia, indice) => {
      fila.append(this.crearCard(curso, instancia, indice + 1, inscripcion));
    });

    bloque.append(titulo, profesor, fila);
    columna.append(bloque);
    return columna;
  }

  crearCard(curso, instancia, numero, inscripcion) {
    const elegida = inscripcion && inscripcion.codigo === instancia.codigo;
    const bloqueada = inscripcion && !elegida;

    const columna = document.createElement("div");
    columna.className = "col-sm-6";

    const card = document.createElement("div");
    card.className = "card h-100 text-center";
    if (elegida) {
      card.classList.add("border-success", "border-2");
    }
    if (bloqueada) {
      card.classList.add("opacity-50");
    }

    const cuerpo = document.createElement("div");
    cuerpo.className = "card-body d-flex flex-column";

    const opcion = document.createElement("span");
    opcion.className = "badge text-bg-primary align-self-center mb-2";
    opcion.textContent = `Opción ${numero}`;

    const fecha = document.createElement("p");
    fecha.className = "fw-bold fs-5 mb-1";
    fecha.textContent = this.formatearFecha(instancia.fechaInicio);

    const horario = document.createElement("p");
    horario.className = "text-muted mb-3";
    horario.textContent = `${instancia.horario} hs`;

    const btnConfirmar = this.crearBoton("Confirmar", "btn btn-warning mt-auto");
    btnConfirmar.addEventListener("click", () =>
      this.handleConfirmar(curso, instancia),
    );

    if (elegida) {
      btnConfirmar.textContent = "Confirmado ✓";
      btnConfirmar.className = "btn btn-success mt-auto";
      btnConfirmar.disabled = true;
    }
    if (bloqueada) {
      btnConfirmar.textContent = "Ya elegiste la otra fecha";
      btnConfirmar.className = "btn btn-secondary mt-auto";
      btnConfirmar.disabled = true;
    }

    cuerpo.append(opcion, fecha, horario, btnConfirmar);
    card.append(cuerpo);
    columna.append(card);
    return columna;
  }

  crearItem(inscripcion) {
    const item = document.createElement("li");
    item.className =
      "list-group-item d-flex flex-wrap gap-2 justify-content-between align-items-center";

    const info = this.crearInfo(inscripcion);

    const botones = document.createElement("div");

    const btnCambiar = this.crearBoton("Cambiar fecha", "btn btn-success me-2");
    btnCambiar.addEventListener("click", () =>
      this.handleCambiarFecha(inscripcion),
    );

    const btnEliminar = this.crearBoton("Borrar", "btn btn-danger");
    btnEliminar.addEventListener("click", () =>
      this.handleEliminar(inscripcion),
    );

    botones.append(btnCambiar, btnEliminar);
    item.append(info, botones);
    return item;
  }

  crearInfo(inscripcion) {
    const info = document.createElement("span");

    const nombre = document.createElement("strong");
    nombre.className = "me-3";
    nombre.textContent = inscripcion.nombre;

    const profesor = document.createElement("span");
    profesor.className = "me-3";
    profesor.textContent = `Profesor = ${inscripcion.profesor}`;

    const fecha = document.createElement("span");
    fecha.className = "me-3";
    fecha.textContent = `Comienza = ${this.formatearFecha(inscripcion.fechaInicio)}`;

    const horario = document.createElement("span");
    horario.textContent = `Horario = ${inscripcion.horario} hs`;

    info.append(nombre, profesor, fecha, horario);
    return info;
  }

  crearBoton(texto, clase) {
    const btn = document.createElement("button");
    btn.textContent = texto;
    btn.className = clase;

    return btn;
  }

  /* Pasar de aaaa-mm-dd a dd/mm/aaaa */
  formatearFecha(fecha) {
    const [anio, mes, dia] = fecha.split("-");
    return `${dia}/${mes}/${anio}`;
  }
}
