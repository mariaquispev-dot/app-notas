const form = document.getElementById("form");
const input = document.getElementById("nota");
const agregar = document.getElementById("agregar");
const lista = document.getElementById("lista");
const estado = document.getElementById("estado");
const box = document.getElementById("deshacer-box");
const msg = document.getElementById("deshacer-msg");
const deshacer = document.getElementById("deshacer");
let borrada = null;

input.oninput = () => (agregar.disabled = !input.value.trim());

function crearNota(texto) {
  const li = document.createElement("li");
  li.className = "nota";
  li.innerHTML = `<span></span><button type="button" class="eliminar" aria-label="Eliminar ${texto}">Eliminar</button>`;
  li.querySelector("span").textContent = texto;
  li.querySelector("button").onclick = () => {
    borrada = { texto, next: li.nextSibling };
    li.remove();
    msg.textContent = `Se eliminó "${texto}".`;
    box.classList.add("visible");
    estado.textContent = "Nota eliminada.";
    deshacer.focus();
  };
  return li;
}

form.onsubmit = (e) => {
  e.preventDefault();
  const texto = input.value.trim();
  if (!texto) return;
  lista.appendChild(crearNota(texto));
  input.value = "";
  agregar.disabled = true;
  estado.textContent = "Nota agregada.";
  input.focus();
};

deshacer.onclick = () => {
  if (!borrada) return;
  lista.insertBefore(crearNota(borrada.texto), borrada.next);
  box.classList.remove("visible");
  estado.textContent = "Eliminación deshecha.";
  borrada = null;
};