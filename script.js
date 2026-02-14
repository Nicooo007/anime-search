const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const typeSelect = document.getElementById("typeSelect");
const limitSelect = document.getElementById("limitSelect");
const resultsDiv = document.getElementById("results");
const statusDiv = document.getElementById("status");

//  Mostrar animes populares al cargar
document.addEventListener("DOMContentLoaded", loadTopAnime);

//  Evento click
searchBtn.addEventListener("click", fetchAnime);

//  Evento ENTER
searchInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    fetchAnime();
  }
});


//  Cargar animes populares
async function loadTopAnime() {
  statusDiv.innerHTML = " Loading top anime...";
  resultsDiv.innerHTML = "";

  try {
    const response = await fetch("https://api.jikan.moe/v4/top/anime?limit=8");
    const data = await response.json();

    statusDiv.innerHTML = " Top Anime";

    displayResults(data.data);

  } catch (error) {
    statusDiv.innerHTML = " Could not load top anime.";
    console.error(error);
  }
}


//  Buscar anime
async function fetchAnime() {
  const query = searchInput.value.trim();
  const type = typeSelect.value;
  const limit = limitSelect.value;

  if (!query) {
    statusDiv.innerHTML = " Please enter an anime name.";
    resultsDiv.innerHTML = "";
    return;
  }

  statusDiv.innerHTML = " Loading...";
  resultsDiv.innerHTML = "";

  try {
    let url = `https://api.jikan.moe/v4/anime?q=${query}&limit=${limit}`;

    if (type) {
      url += `&type=${type}`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("API Error");
    }

    const data = await response.json();

    if (!data.data || data.data.length === 0) {
      statusDiv.innerHTML = " No results found.";
      return;
    }

    statusDiv.innerHTML = ` Results for "${query}"`;

    displayResults(data.data);

  } catch (error) {
    statusDiv.innerHTML = " Something went wrong.";
    console.error(error);
  }
}


// Mostrar resultados
function displayResults(animes) {
  resultsDiv.innerHTML = "";

  animes.forEach(anime => {
    const card = document.createElement("div");
    card.classList.add("card");

    const year = anime.year ? anime.year : "Unknown";
    const synopsis = anime.synopsis
      ? anime.synopsis.substring(0, 100) + "..."
      : "No description available.";

    card.innerHTML = `
      <img src="${anime.images.jpg.image_url}" alt="${anime.title}">
      <h3>${anime.title}</h3>
      <p> Score: ${anime.score ?? "N/A"}</p>
      <p> Year: ${year}</p>
      <p>${synopsis}</p>
    `;

    resultsDiv.appendChild(card);
  });
}
