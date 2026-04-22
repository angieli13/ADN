// SOSPECHOSOS
const suspects = [
  { name: "Carla", top: "TACGATCATGCGAT" },
  { name: "Roberto", top: "ATCGCTAGTACGCT" },
  { name: "Miguel", top: "ATGCTAGTACGCTA" }, // 👈 CULPABLE
  { name: "Daniela", top: "GCTAGTACGCTATG" },
];

// evidencia en orientación correcta (5'→3')
const evidence = "ATGCTAGTACGCTA";

const container = document.getElementById("suspects");

// FUNCIÓN COMPLEMENTARIA
function complement(base) {
  return { A: "T", T: "A", G: "C", C: "G" }[base];
}

// 🚨 TYPEWRITER
const text = "🚨 CASO FORENSE: EL ROBO DE LA JOYERÍA 💎";
let i = 0;
let isDeleting = false;

function typeLoop() {
  const el = document.getElementById("typewriter");

  if (!isDeleting) {
    el.textContent = text.substring(0, i + 1);
    i++;
    if (i === text.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1500);
      return;
    }
  } else {
    el.textContent = text.substring(0, i - 1);
    i--;
    if (i === 0) isDeleting = false;
  }

  setTimeout(typeLoop, isDeleting ? 30 : 60);
}
typeLoop();

// CREAR SOSPECHOSOS
function createSuspects() {
  suspects.forEach((s) => {
    const div = document.createElement("div");
    div.className = "suspect";

    const name = document.createElement("h3");
    name.textContent = "🕵️ " + s.name;

    // cadena superior
    const top = document.createElement("div");
    top.className = "dna";
    top.textContent = "5' - " + s.top.split("").join(" ") + " - 3'";

    // cadena inferior
    const bottom = document.createElement("div");
    bottom.className = "dna";

    const start = document.createElement("span");
    start.textContent = "3' - ";
    bottom.appendChild(start);

    const zones = [];

    s.top.split("").forEach(() => {
      const z = document.createElement("div");
      z.className = "dropzone";

      z.ondragover = (e) => e.preventDefault();

      z.ondrop = (e) => {
        e.preventDefault();
        if (!window.dragged) return;

        const origen = window.dragged.parentNode;

        // SI YA HAY UNA BASE → INTERCAMBIO
        if (z.firstChild) {
          const temp = z.firstChild;
          origen.appendChild(temp);
        }

        z.appendChild(window.dragged);
      };

      bottom.appendChild(z);
      zones.push(z);
    });

    const end = document.createElement("span");
    end.textContent = " - 5'";
    bottom.appendChild(end);

    // BANCO
    const bank = document.createElement("div");

    const bases = s.top.split("").map(complement);
    bases.sort(() => Math.random() - 0.5);

    bases.forEach((b) => {
      const el = document.createElement("div");
      el.className = "base " + b;
      el.textContent = b;
      el.draggable = true;

      el.ondragstart = () => {
        window.dragged = el;
      };

      bank.appendChild(el);
    });

    // BOTÓN
    const btn = document.createElement("button");
    btn.textContent = "🔎 Marcar como sospechoso";

    btn.onclick = () => {
      let result = "";

      zones.forEach((z) => {
        if (z.firstChild) {
          result += z.firstChild.textContent;
        }
      });

      const correct = s.top.split("").map(complement).join("");

      div.classList.remove("correct", "incorrect");

      if (result.length !== correct.length) {
        div.classList.add("incorrect");
        alert("⚠️ Completa toda la cadena");
        return;
      }

      if (result !== correct) {
        div.classList.add("incorrect");
        alert("❌ ADN incorrecto");
        return;
      }

      div.classList.add("correct");

      // 🚨 ahora sí: culpable Miguel por orientación correcta
      if (s.top === evidence) {
        showModal(`
  Secuencia validada correctamente.<br><br>

  La cadena de ADN reconstruida coincide con la evidencia forense
  en orientación 5' → 3'.<br><br>

  El análisis comparativo confirma una correspondencia exacta con el perfil genético de <b>${s.name}</b>.<br><br>

  <span style="color:#00d4ff;">Conclusión:</span> Coincidencia total. Individuo identificado como responsable del evento investigado.
`);
      } else {
        alert("❌ No coincide con la evidencia");
      }
    };

    div.appendChild(name);
    div.appendChild(top);
    div.appendChild(bottom);
    div.appendChild(bank);
    div.appendChild(btn);

    container.appendChild(div);
  });
}

createSuspects();

function showModal(text) {
  const modal = document.getElementById("modal");
  const modalText = document.getElementById("modal-text");

  modalText.innerHTML = text;
  modal.classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}
