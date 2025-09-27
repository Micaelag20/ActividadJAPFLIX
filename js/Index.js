const URL_API = "https://japceibal.github.io/japflix_api/movies-data.json";
let peliculas = [];

document.addEventListener("DOMContentLoaded", iniciarApp);

function iniciarApp() {
  cargarPeliculas();
  document.getElementById("btnBuscar").addEventListener("click", buscarPeliculas);
}

async function cargarPeliculas() {
  try {
    const res = await fetch(URL_API);
    peliculas = await res.json();
  } catch (error) {
    console.error("Error al cargar las películas", error);
  }
}
// Función para buscar películas
function buscarPeliculas() {
  const input = document.getElementById("inputBuscar").value.trim().toLowerCase();
  const lista = document.getElementById("lista");
  const detalle = document.getElementById("detallePelicula");

  const resultados = peliculas.filter(pelicula =>
    pelicula.title.toLowerCase().includes(input) ||
    pelicula.tagline.toLowerCase().includes(input) ||
    pelicula.overview.toLowerCase().includes(input) ||
    pelicula.genres.some(g => g.name.toLowerCase().includes(input))
  );

  if (resultados.length === 0) {
    lista.innerHTML = "<li class='list-group-item text-light bg-secondary'>No se encontraron resultados.</li>";
    return;
  }

// Mostrar resultados
  resultados.forEach(pelicula => {
    const li = document.createElement("li");
    li.className = "list-group-item list-group-item-action bg-dark text-light";
    li.innerHTML = `
      <div class="d-flex w-100 justify-content-between">
        <h5 class="mb-1">${pelicula.title}</h5>
        <small>${generarEstrellas(pelicula.vote_average)}</small>
      </div>
      <p class="mb-1"><em>${pelicula.tagline}</em></p>
    `;
    li.addEventListener("click", () => mostrarDetalles(pelicula));
    lista.appendChild(li);
  });
}

// Función para generar estrellas
function generarEstrellas(vote_average) {
  const estrellas = Math.round(vote_average) / 2;
  let html = "";
  for (let i = 1; i <= 5; i++) {
    if (estrellas >= i) {
      html += '<i class="fa fa-star text-warning"></i>';
    } else if (estrellas >= i - 0.5) {
      html += '<i class="fa fa-star-half-o text-warning"></i>';
    } else {
      html += '<i class="fa fa-star-o text-warning"></i>';
    }
  }
  return html;
}

// Función para mostrar detalles de la película
function mostrarDetalles(pelicula) {
  const detalle = document.getElementById("detallePelicula");
  detalle.classList.remove("d-none");

// Actualizar detalles
  document.getElementById("detalleTitulo").innerText = pelicula.title;
  document.getElementById("detalleOverview").innerText = pelicula.overview;

  const generos = pelicula.genres.map(g => g.name).join(", ");
  document.getElementById("detalleGeneros").innerText = generos;

  const anio = pelicula.release_date.split("-")[0];
  document.getElementById("detalleAnio").innerText = anio;

  // Función para mostrar detalles de la película
  document.getElementById("detalleDuracion").innerText = pelicula.runtime || "N/D";
  document.getElementById("detallePresupuesto").innerText = formatearMoneda(pelicula.budget);
  document.getElementById("detalleGanancias").innerText = formatearMoneda(pelicula.revenue);
}

function formatearMoneda(valor) {
  return valor.toLocaleString("en-US", { minimumFractionDigits: 0 });
}