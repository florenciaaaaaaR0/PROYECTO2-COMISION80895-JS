const form = document.getElementById("planilladigital");
const container = document.getElementById("contenedordeplanilla");
let productId = 1;
let products = [];

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("paciente").value;
  const habitacion = document.getElementById("habitacion").value;
  const informe = document.getElementById("informe").value;
  const sistolica = document.getElementById("sistolica").value;
  const diastolica = document.getElementById("diastolica").value;
  const media = document.getElementById("media").value;
  const temperatura = document.getElementById("temperatura").value;
  const respiratoria = document.getElementById("respiratoria").value;
  const cardiaca = document.getElementById("cardiaca").value;
  const saturacion = document.getElementById("saturacion").value;

  if (
    !name ||
    !habitacion ||
    !informe ||
    !sistolica ||
    !diastolica ||
    !media ||
    !temperatura ||
    !respiratoria ||
    !cardiaca ||
    !saturacion
  ) {
    alert("Por favor, complete todos los campos.");
    return;
  }

  const product = {
    id: productId++,
    paciente: name,
    habitacion: habitacion,
    informe: informe,
    sistolica: sistolica,
    diastolica: diastolica,
    media: media,
    temperatura: temperatura,
    respiratoria: respiratoria,
    cardiaca: cardiaca,
    saturacion: saturacion,
  };

  products.push(product);
  renderProduct(product);
  form.reset();
});

function renderProduct(product) {
  const productDiv = document.createElement("div");
  productDiv.classList.add("planilla-item");
  productDiv.dataset.id = product.id;

  productDiv.innerHTML = `<div>
      <p><strong>${product.paciente}</strong> (Habitación: ${product.habitacion})</p>
      <p><em>Informe: ${product.informe}</em></p>
      <p>Sistólica: ${product.sistolica} mmHg | Diastólica: ${product.diastolica} mmHg</p>
      <p>Media Arterial: ${product.media} mmHg | Temperatura: ${product.temperatura} °C</p>
      <p>Frecuencia Respiratoria: ${product.respiratoria} | Frecuencia Cardiaca: ${product.cardiaca}</p>
      <p>Saturación de Oxígeno: ${product.saturacion}%</p>
    </div>
    <div>
      <button class="delete-button">Eliminar</button>
    </div> `;

  productDiv.querySelector(".delete-button").addEventListener("click", () => {
    deleteProduct(product.id);
  });

  container.appendChild(productDiv);
}

function deleteProduct(id) {
  products = products.filter((product) => product.id !== id);

  const productDiv = container.querySelector(`[data-id="${id}"]`);
  if (productDiv) productDiv.remove();
}
