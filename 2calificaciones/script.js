// Datos iniciales con varios cursos y alumnos
const cursos = {
  "Curso 1": ["Ana", "Luis", "María", "Carlos"],
  "Curso 2": ["Sofía", "Diego", "Laura", "Pedro", "Marta"],
  "Curso 3": ["Jorge", "Elena", "Raúl"]
};

const cursoSelect = document.getElementById("cursoSelect");
const alumnosContainer = document.getElementById("alumnosContainer");
const resultadosDiv = document.getElementById("resultados");

// Carga los cursos en el select
function cargarCursos() {
  for (const curso in cursos) {
    const option = document.createElement("option");
    option.value = curso;
    option.textContent = curso;
    cursoSelect.appendChild(option);
  }
}

// Muestra inputs para ingresar notas de los alumnos del curso seleccionado
function mostrarAlumnos() {
  const curso = cursoSelect.value;
  alumnosContainer.innerHTML = "";

  if (!curso || !cursos[curso]) {
    alumnosContainer.textContent = "Selecciona un curso válido";
    return;
  }

  cursos[curso].forEach(alumno => {
    const divAlumno = document.createElement("div");
    divAlumno.classList.add("alumno");

    const label = document.createElement("label");
    label.textContent = alumno;

    const input = document.createElement("input");
    input.type = "number";
    input.min = 0;
    input.max = 10;
    input.step = "0.1";
    input.placeholder = "Nota (0-10)";
    input.name = alumno;

    divAlumno.appendChild(label);
    divAlumno.appendChild(input);
    alumnosContainer.appendChild(divAlumno);
  });
}

// Procesa las notas ingresadas, calcula estadísticas por curso y globales
function procesarCalificaciones() {
  resultadosDiv.innerHTML = "";
  const cursoSeleccionado = cursoSelect.value;

  if (!cursoSeleccionado || !cursos[cursoSeleccionado]) {
    resultadosDiv.textContent = "Por favor selecciona un curso válido.";
    return;
  }

  const inputs = alumnosContainer.querySelectorAll("input");
  let notasCurso = [];

  for (const input of inputs) {
    const valor = parseFloat(input.value);
    if (isNaN(valor) || valor < 0 || valor > 10) {
      resultadosDiv.textContent = `Nota inválida para el alumno "${input.name}". Debe estar entre 0 y 10.`;
      return;
    }
    notasCurso.push({ alumno: input.name, nota: valor });
  }

  if (notasCurso.length === 0) {
    resultadosDiv.textContent = "No se ingresaron notas para el curso.";
    return;
  }

  // Estadísticas por curso
  const sumaCurso = notasCurso.reduce((acc, cur) => acc + cur.nota, 0);
  const promedioCurso = (sumaCurso / notasCurso.length).toFixed(2);
  const notaMaxCurso = Math.max(...notasCurso.map(n => n.nota));
  const notaMinCurso = Math.min(...notasCurso.map(n => n.nota));
  const aprobadosCurso = notasCurso.filter(n => n.nota >= 6).length;
  const reprobadosCurso = notasCurso.length - aprobadosCurso;

  // Mostrar resultados
  let htmlResultados = `
    <h2>Resultados - ${cursoSeleccionado}</h2>
    <p><strong>Promedio:</strong> ${promedioCurso}</p>
    <p><strong>Nota máxima:</strong> ${notaMaxCurso}</p>
    <p><strong>Nota mínima:</strong> ${notaMinCurso}</p>
    <p><strong>Aprobados:</strong> ${aprobadosCurso} (${((aprobadosCurso / notasCurso.length) * 100).toFixed(1)}%)</p>
    <p><strong>Reprobados:</strong> ${reprobadosCurso} (${((reprobadosCurso / notasCurso.length) * 100).toFixed(1)}%)</p>
    <h3>Detalle de alumnos:</h3>
    <ul>
  `;

  notasCurso.forEach(({ alumno, nota }) => {
    let mencion = "";
    if (nota >= 9) mencion = " (Excelente)";
    else if (nota >= 7) mencion = " (Bueno)";
    else if (nota >= 6) mencion = " (Suficiente)";
    else mencion = " (Reprobado)";

    htmlResultados += `<li>${alumno}: ${nota}${mencion}</li>`;
  });

  htmlResultados += "</ul>";

  resultadosDiv.innerHTML = htmlResultados;
}

// Inicialización
cargarCursos();
mostrarAlumnos();
