const zoneButtons = document.querySelectorAll(".zone-chip[data-zone]");
const faceZones = document.querySelectorAll(".face-zone[data-zone]");

const infoTitle = document.getElementById("info-title");
const infoDescription = document.getElementById("info-description");
const infoTags = document.getElementById("info-tags");
const objectivesLeft = document.getElementById("info-objectives-left");
const objectivesRight = document.getElementById("info-objectives-right");

const ZONE_DATA = {
    pomulos: {
        title: "Pómulos",
        description:
            "Zona clave en armonización facial. Su proyección influye en la estructura del tercio medio y en la percepción de juventud del rostro.",
        tags: ["Ácido hialurónico", "Bioestimuladores", "Perfilado estructural"],
        objectives: ["Dar soporte", "Recuperar volumen", "Mejorar contorno"]
    },
    labios: {
        title: "Labios",
        description:
            "Zona central del tercio inferior. Se evalúan volumen, hidratación, perfilado, proporción y definición del contorno.",
        tags: ["Perfilado labial", "Hidratación", "Voluminización"],
        objectives: ["Definir contorno", "Mejorar hidratación", "Aportar volumen"]
    },
    nariz: {
        title: "Nariz",
        description:
            "Punto estructural del rostro que impacta en perfil, proyección y equilibrio general de la armonización facial.",
        tags: ["Rinomodelación", "Proyección", "Perfil facial"],
        objectives: ["Afinar perfil", "Mejorar proporción", "Corregir irregularidades"]
    },
    menton: {
        title: "Mentón",
        description:
            "Zona de soporte y definición del tercio inferior. Mejora la proporción del perfil y el balance facial.",
        tags: ["Proyección mentoniana", "Definición", "Perfil"],
        objectives: ["Proyectar mentón", "Equilibrar perfil", "Definir tercio inferior"]
    },
    mandibula: {
        title: "Mandíbula",
        description:
            "Región relacionada con contorno, soporte y definición facial. Muy utilizada para remarcar líneas del tercio inferior.",
        tags: ["Jawline", "Contorno", "Definición estructural"],
        objectives: ["Marcar contorno", "Aportar soporte", "Definir mandíbula"]
    },
    ojeras: {
        title: "Ojeras",
        description:
            "Zona delicada del área periocular. Se trabaja para suavizar hundimiento, transición y aspecto cansado.",
        tags: ["Periocular", "Suavizado", "Transición"],
        objectives: ["Disimular hundimiento", "Suavizar transición", "Mejorar aspecto cansado"]
    },
    frente: {
        title: "Frente",
        description:
            "Región superior del rostro asociada a expresión, líneas horizontales y balance general del tercio superior.",
        tags: ["Botox", "Expresión", "Tercio superior"],
        objectives: ["Suavizar líneas", "Controlar expresión", "Armonizar tercio superior"]
    }
};

function renderTags(tags) {
    infoTags.innerHTML = "";
    tags.forEach((tag) => {
        const span = document.createElement("span");
        span.textContent = tag;
        infoTags.appendChild(span);
    });
}

function renderObjectives(objectives) {
    objectivesLeft.innerHTML = "";
    objectivesRight.innerHTML = "";

    const midpoint = Math.ceil(objectives.length / 2);
    const leftItems = objectives.slice(0, midpoint);
    const rightItems = objectives.slice(midpoint);

    leftItems.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        objectivesLeft.appendChild(li);
    });

    rightItems.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        objectivesRight.appendChild(li);
    });
}

function setZone(zoneKey) {
    const data = ZONE_DATA[zoneKey];
    if (!data) return;

    zoneButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.zone === zoneKey);
    });

    faceZones.forEach((zone) => {
        zone.classList.toggle("active", zone.dataset.zone === zoneKey);
    });

    infoTitle.textContent = data.title;
    infoDescription.textContent = data.description;

    renderTags(data.tags);
    renderObjectives(data.objectives);
}

zoneButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        setZone(btn.dataset.zone);
    });
});

faceZones.forEach((zone) => {
    zone.addEventListener("mouseenter", () => {
        setZone(zone.dataset.zone);
    });

    zone.addEventListener("focus", () => {
        setZone(zone.dataset.zone);
    });

    zone.addEventListener("click", () => {
        setZone(zone.dataset.zone);
    });
});

setZone("pomulos");