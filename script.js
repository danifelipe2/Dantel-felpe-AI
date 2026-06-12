/* ============================================
   DANTEL FELIPE AI - script.js
   ============================================ */

/* ---------- CAMBIO DE MÓDULOS ---------- */

function showModule(id) {

    const modules = document.querySelectorAll(".module");

    modules.forEach(module => {
        module.classList.remove("active");
    });

    const selected = document.getElementById(id);

    if (selected) {
        selected.classList.add("active");
    }

}

/* ---------- CAMBIO DE TEMA ---------- */

function toggleTheme() {

    const body = document.body;

    if (body.classList.contains("dark-theme")) {

        body.classList.remove("dark-theme");
        body.classList.add("light-theme");

    } else {

        body.classList.remove("light-theme");
        body.classList.add("dark-theme");

    }

}

/* ---------- CHAT IA ---------- */

function sendMessage() {

    const input = document.getElementById("userInput");
    const messages = document.getElementById("chatMessages");

    if (!input || !messages) return;

    const text = input.value.trim();

    if (text === "") return;

    messages.innerHTML += `
        <div class="user-message">
            <strong>Tú:</strong><br>
            ${text}
        </div>
    `;

    let response = generateAIResponse(text);

    messages.innerHTML += `
        <div class="bot-message">
            <strong>Dantel Felipe AI:</strong><br>
            ${response}
        </div>
    `;

    input.value = "";

    messages.scrollTop = messages.scrollHeight;

}

/* ---------- RESPUESTAS GENERALES ---------- */

function generateAIResponse(question) {

    const q = question.toLowerCase();

    if (q.includes("hola")) {
        return "¡Hola! 😊 ¿En qué puedo ayudarte hoy?";
    }

    if (q.includes("word")) {
        return "Microsoft Word permite crear informes, cartas, trabajos académicos y documentos profesionales. También puedes insertar tablas, imágenes y referencias.";
    }

    if (q.includes("excel")) {
        return "Excel sirve para organizar datos, crear fórmulas, elaborar gráficos y analizar información mediante tablas dinámicas y funciones.";
    }

    if (q.includes("powerpoint")) {
        return "PowerPoint permite diseñar presentaciones atractivas utilizando texto, imágenes, videos, iconos, gráficos y animaciones.";
    }

    if (q.includes("inteligencia artificial") || q.includes("ia")) {
        return "La Inteligencia Artificial es una tecnología que permite a los sistemas aprender, analizar datos y asistir a las personas en la resolución de tareas y problemas.";
    }

    if (q.includes("html")) {
        return "HTML es el lenguaje utilizado para estructurar páginas web mediante etiquetas como encabezados, párrafos, imágenes, tablas y formularios.";
    }

    if (q.includes("css")) {
        return "CSS se utiliza para diseñar páginas web, controlar colores, tamaños, animaciones, fuentes y hacer interfaces modernas.";
    }

    if (q.includes("javascript")) {
        return "JavaScript agrega interactividad a las páginas web, permitiendo crear botones dinámicos, chats, validaciones y aplicaciones completas.";
    }

    return "He entendido tu consulta. Puedo ayudarte con Word, Excel, PowerPoint, HTML, CSS, JavaScript, programación e inteligencia artificial.";
}

/* ---------- WORD ---------- */

function answerWord() {

    const output = document.getElementById("wordAnswer");

    output.innerHTML = `
        <strong>Respuesta:</strong><br><br>

        Para crear una tabla de contenido en Word:

        <ul>
            <li>Aplica estilos de Título 1, Título 2 y Título 3.</li>
            <li>Haz clic en Referencias.</li>
            <li>Selecciona Tabla de contenido automática.</li>
            <li>Actualízala cuando modifiques el documento.</li>
        </ul>
    `;

}

/* ---------- EXCEL ---------- */

function answerExcel() {

    const output = document.getElementById("excelAnswer");

    output.innerHTML = `
        <strong>Consejo de Excel:</strong><br><br>

        El error <b>#N/A</b> normalmente indica que Excel no encuentra un valor en una búsqueda.

        Revisa:
        <ul>
            <li>BUSCARV o BUSCARX.</li>
            <li>Coincidencias exactas.</li>
            <li>Celdas vacías.</li>
            <li>Errores de escritura.</li>
        </ul>
    `;

}

/* ---------- POWERPOINT ---------- */

function answerPowerPoint() {

    const output = document.getElementById("pptAnswer");

    output.innerHTML = `
        <strong>Sugerencia:</strong><br><br>

        Una buena presentación contiene:

        <ol>
            <li>Portada.</li>
            <li>Introducción.</li>
            <li>Desarrollo del tema.</li>
            <li>Imágenes de apoyo.</li>
            <li>Conclusión.</li>
            <li>Preguntas finales.</li>
        </ol>
    `;

}

/* ---------- GENERADOR ---------- */

function generateDocument() {

    const topicInput = document.getElementById("documentTopic");
    const result = document.getElementById("documentResult");

    if (!topicInput || !result) return;

    const topic = topicInput.value.trim();

    if (topic === "") {

        result.innerHTML =
            "Escribe un tema para generar el documento.";

        return;
    }

    result.innerHTML = `
        <h3>${topic}</h3>

        <p>
        Este es un borrador generado automáticamente por
        <strong>Dantel Felipe AI</strong>.
        </p>

        <p>
        Introducción:
        El tema <strong>${topic}</strong> tiene una gran importancia
        en la actualidad debido a su impacto en diferentes áreas
        del conocimiento y la tecnología.
        </p>

        <p>
        Desarrollo:
        Se recomienda investigar antecedentes, conceptos,
        ventajas, aplicaciones prácticas y conclusiones para
        construir un documento sólido y bien fundamentado.
        </p>

        <p>
        Conclusión:
        Una correcta planificación y análisis del tema permite
        comprender mejor su utilidad y aplicarlo en proyectos
        académicos o profesionales.
        </p>
    `;

}

/* ---------- ENTER PARA ENVIAR ---------- */

document.addEventListener("DOMContentLoaded", () => {

    const input = document.getElementById("userInput");

    if (input) {

        input.addEventListener("keypress", function (event) {

            if (event.key === "Enter") {

                sendMessage();

            }

        });

    }

});
