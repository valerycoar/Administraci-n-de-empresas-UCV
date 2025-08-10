// Lista de cursos con prerrequisitos
const cursos = [
    { id: "pensamiento", nombre: "Pensamiento Lógico", prereq: [] },
    { id: "habilidades", nombre: "Habilidades Comunicativas", prereq: [] },
    { id: "ods", nombre: "Objetivos de Desarrollo Sostenible", prereq: [] },
    { id: "fundamentos", nombre: "Fundamentos de la Administración", prereq: [] },
    { id: "ingles1", nombre: "Inglés I", prereq: [] },

    { id: "cambio", nombre: "Cambio Climático y Gestión de Riesgos", prereq: ["pensamiento"] },
    { id: "costos", nombre: "Costos y Presupuestos", prereq: ["fundamentos"] },
    { id: "catedra", nombre: "Cátedra Vallejo", prereq: [] },
    { id: "economia", nombre: "Economía", prereq: ["fundamentos"] },
    { id: "ingles2", nombre: "Inglés II", prereq: ["ingles1"] },

    // Agrega aquí el resto de cursos siguiendo el mismo formato
];

// Cargar progreso desde localStorage
let progreso = JSON.parse(localStorage.getItem("mallaProgreso")) || [];

// Renderizar malla
function renderMalla() {
    const contenedor = document.getElementById("malla");
    contenedor.innerHTML = "";

    cursos.forEach(curso => {
        const div = document.createElement("div");
        div.classList.add("curso");

        const aprobado = progreso.includes(curso.id);
        const bloqueado = !curso.prereq.every(req => progreso.includes(req));

        if (aprobado) div.classList.add("aprobado");
        if (bloqueado && !aprobado) div.classList.add("bloqueado");

        div.textContent = curso.nombre;

        if (!bloqueado && !aprobado) {
            div.addEventListener("click", () => marcarAprobado(curso.id));
        }

        contenedor.appendChild(div);
    });
}

function marcarAprobado(id) {
    if (!progreso.includes(id)) {
        progreso.push(id);
        localStorage.setItem("mallaProgreso", JSON.stringify(progreso));
        renderMalla();
    }
}

renderMalla();
