const form = document.getElementById("reservaForm");
const lista = document.getElementById("listaReservas");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const laboratorio = document.getElementById("laboratorio").value;
  const data = document.getElementById("data").value;
  const inicio = document.getElementById("horaInicio").value;
  const fim = document.getElementById("horaFim").value;

  const item = document.createElement("li");
  item.textContent = `${laboratorio} | ${data} | ${inicio} - ${fim} | Responsável: ${nome}`;

  lista.appendChild(item);

  form.reset();
});
