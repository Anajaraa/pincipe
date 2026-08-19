// Edite livremente as fotos e frases abaixo.
// src: caminho da imagem (pasta images/) | phrase: frase que aparece sobre a foto
const slides = [
  { src: "images/ele.jpeg", phrase: "meu lugar favorito é do teu lado" },
  { src: "images/bb.jpg", phrase: "você chegou e virou minha música favorita" },
  { src: "images/fofos.png", phrase: "de todos os supuestos, você é o mais certo" },
  { src: "images/fofo.jpg", phrase: "meu fofo favorito" },
  { src: "images/braço.jpeg", phrase: "seguro no seu braço, tudo fica bem" },
  { src: "images/papel.jpg", phrase: "ps meu papel de parede é melhor que o teu" },
  { src: "images/5.png", phrase: "desculpa ser tão neura com algumas coisas mas é porque quero que tudo seja perfeitinho igual tu é" },
  { src: "images/mine.png", phrase: "construiu meu castelo, meu pincipe biogdinho lindo" },
  { src: "images/more.png", phrase: "tu consegue ser safado e engraçado e isso me faz querer mais" },
  { src: "images/rematch.png", phrase: "consegue ser bom em tudo" },
  { src: "images/rematch2.png", phrase: "sempre vai ser o primeiro em tudo na minha vida" },
  { src: "images/met1.png", phrase: "desde que te conheci, tudo ficou mais leve" },
  { src: "images/met2.png", phrase: "melhor decisão: ter te conhecido" },
  { src: "images/lego1.png", phrase: "a gente monta um ao outro, peça por peça" },
  { src: "images/lego2.png", phrase: "juntos, encaixamos direitinho" },
  { src: "images/ada.png", phrase: "te amo mais que ontem, menos que amanhã" },
  { src: "images/image.png", phrase: "joga comigo joguinhos bobos só pra me fazer feliz, e faz sempre" },
  { src: "images/WhatsApp Image 2026-07-14 at 23.18.09.jpeg", phrase: "guardo cada momento nosso com carinho" },
];

// Cole aqui a letra da música (apenas se você tiver os direitos/autorização de uso).
// Deixe vazio ("") para manter o aviso padrão na tela.
const lyrics = "";

let i = 0;
const INTERVAL_MS = 4500;

const carouselEl = document.getElementById("carousel");
const dotsEl = document.getElementById("dots");

function renderCarousel() {
  carouselEl.innerHTML = slides
    .map(
      (s, idx) => `
      <figure class="slide${idx === i ? " active" : ""}" data-index="${idx}">
        <img src="${s.src}" alt="${s.phrase}" />
        <figcaption>${s.phrase}</figcaption>
      </figure>`
    )
    .join("");

  dotsEl.innerHTML = slides
    .map(
      (_, idx) =>
        `<button class="dot${idx === i ? " active" : ""}" data-index="${idx}" aria-label="Ir para slide ${idx + 1}"></button>`
    )
    .join("");

  dotsEl.querySelectorAll(".dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      i = Number(dot.dataset.index);
      updateActive();
      resetInterval();
    });
  });
}

function updateActive() {
  carouselEl.querySelectorAll(".slide").forEach((el) => {
    el.classList.toggle("active", Number(el.dataset.index) === i);
  });
  dotsEl.querySelectorAll(".dot").forEach((el) => {
    el.classList.toggle("active", Number(el.dataset.index) === i);
  });
}

let timer;
function resetInterval() {
  clearInterval(timer);
  timer = setInterval(() => {
    i = (i + 1) % slides.length;
    updateActive();
  }, INTERVAL_MS);
}

renderCarousel();
resetInterval();

// Letra
const lyricsBox = document.getElementById("lyricsBox");
if (lyrics.trim() !== "") {
  lyricsBox.textContent = lyrics;
  lyricsBox.classList.remove("lyrics-placeholder");
  lyricsBox.classList.add("lyrics-text");
}
