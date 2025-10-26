const CHAVE_API = "685cd6e9"; // substitua por sua chave real
const URL_BASE = "https://www.omdbapi.com/";

const campoBusca = document.getElementById("campo-busca");
const listaResultados = document.getElementById("lista-resultados");
const mensagemStatus = document.getElementById("mensagem-status");

async function buscarFilmes(termo) {
  mensagemStatus.textContent = "Carregando...";
  listaResultados.innerHTML = "";

  try {
    const resposta = await fetch(`${URL_BASE}?apikey=${CHAVE_API}&s=${termo}`);
    const dados = await resposta.json();

    if (dados.Response === "True") {
      mensagemStatus.textContent = `Resultados para "${termo}":`;
      exibirResultados(dados.Search);
    } else {
      mensagemStatus.textContent = "Nenhum filme encontrado 😕";
    }
  } catch (erro) {
    mensagemStatus.textContent = "Erro ao buscar filmes. Tente novamente.";
  }
}

function exibirResultados(filmes) {
  listaResultados.innerHTML = filmes.map(filme => `
    <div class="card">
      <img src="${filme.Poster !== "N/A" ? filme.Poster : "https://via.placeholder.com/300x450?text=Sem+Imagem"}" alt="${filme.Title}">
      <h2>${filme.Title}</h2>
      <p>${filme.Year}</p>
    </div>
  `).join("");
}

campoBusca.addEventListener("keyup", (e) => {
  const termo = e.target.value.trim();
  if (termo.length > 2) buscarFilmes(termo);
});
