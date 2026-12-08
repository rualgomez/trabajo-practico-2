/*
Oferta de cursos: cada curso tiene dos instancias (opciones de fecha de inicio).
codigo - string (identifica la instancia)
fechaInicio - string (formato aaaa-mm-dd)
horario - string
*/

export const ofertaCursos = [
  {
    nombre: "HTML y CSS",
    profesor: "Fernando",
    instancias: [
      { codigo: "html-1", fechaInicio: "2027-03-01", horario: "08:00 a 10:00" },
      { codigo: "html-2", fechaInicio: "2027-05-03", horario: "18:00 a 20:00" },
    ],
  },
  {
    nombre: "JavaScript",
    profesor: "Luka",
    instancias: [
      { codigo: "js-1", fechaInicio: "2027-03-08", horario: "10:00 a 12:00" },
      { codigo: "js-2", fechaInicio: "2027-05-10", horario: "20:00 a 22:00" },
    ],
  },
  {
    nombre: "Bootstrap",
    profesor: "Walter",
    instancias: [
      { codigo: "bootstrap-1", fechaInicio: "2027-03-15", horario: "14:00 a 16:00" },
      { codigo: "bootstrap-2", fechaInicio: "2027-05-17", horario: "18:00 a 20:00" },
    ],
  },
  {
    nombre: "React",
    profesor: "Mariel",
    instancias: [
      { codigo: "react-1", fechaInicio: "2027-03-22", horario: "18:00 a 20:00" },
      { codigo: "react-2", fechaInicio: "2027-05-24", horario: "10:00 a 12:00" },
    ],
  },
  {
    nombre: "Node.js",
    profesor: "Ethel",
    instancias: [
      { codigo: "node-1", fechaInicio: "2027-04-05", horario: "20:00 a 22:00" },
      { codigo: "node-2", fechaInicio: "2027-06-07", horario: "14:00 a 16:00" },
    ],
  },
  {
    nombre: "Bases de datos",
    profesor: "Rubén",
    instancias: [
      { codigo: "bd-1", fechaInicio: "2027-04-12", horario: "08:00 a 10:00" },
      { codigo: "bd-2", fechaInicio: "2027-06-14", horario: "18:00 a 20:00" },
    ],
  },
];
