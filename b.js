const form = document.getElementById("form");
const lista = document.getElementById("lista");

form.addEventListener("submit", e => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const data = document.getElementById("data").value;
  const hora = document.getElementById("hora").value;

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${nome} • ${data} às ${hora}</span>
    <button class="remove">Excluir</button>
  `;

  li.querySelector(".remove").onclick = () => li.remove();

  lista.appendChild(li);
  form.reset();
});
