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

    // 🔬 CADENA SUPERIOR
    const top = document.createElement("div");
    top.className = "dna top-dna";

    const startTop = document.createElement("span");
    startTop.textContent = "5' - ";
    top.appendChild(startTop);

    s.top.split("").forEach((base) => {
      const b = document.createElement("span");
      b.className = "guide-base";
      b.textContent = base;
      top.appendChild(b);
    });

    const endTop = document.createElement("span");
    endTop.textContent = " - 3'";
    top.appendChild(endTop);

    // 🧬 CADENA INFERIOR
    const bottom = document.createElement("div");
    bottom.className = "dna";

    const startBottom = document.createElement("span");
    startBottom.textContent = "3' - ";
    bottom.appendChild(startBottom);

    const zones = [];

    s.top.split("").forEach(() => {
      const z = document.createElement("div");
      z.className = "dropzone";

      z.ondragover = (e) => e.preventDefault();

      z.ondrop = (e) => {
        e.preventDefault();
        if (!window.dragged) return;

        const origen = window.dragged.parentNode;

        // intercambio si ya hay base
        if (z.firstChild) {
          const temp = z.firstChild;
          origen.appendChild(temp);
        }

        z.appendChild(window.dragged);
      };

      bottom.appendChild(z);
      zones.push(z);
    });

    const endBottom = document.createElement("span");
    endBottom.textContent = " - 5'";
    bottom.appendChild(endBottom);

    // 🧪 BANCO DE BASES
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

    // 🔎 BOTÓN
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

      if (result.length !== correct.length) {
        alert("⚠️ Completa toda la cadena");
        return;
      }

      if (result !== correct) {
        alert("❌ ADN incorrecto");
        return;
      }

      div.classList.add("correct");

      if (s.top === evidence) {
        showModal(`
          Secuencia validada correctamente.<br><br>

          Coincidencia exacta con la evidencia forense (5' → 3').<br><br>

          <span style="color:#00d4ff;">Conclusión:</span> ${s.name} es el responsable del evento investigado.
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

// MODAL
function showModal(text) {
  const modal = document.getElementById("modal");
  const modalText = document.getElementById("modal-text");

  modalText.innerHTML = text;
  modal.classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}