const moods = {
  calm: {
    bg: "#2d4059",
    accent: "#00adb5",
    quote: "Respire fundo. O mundo pode esperar um pouco. Fique calmo...",
  },
  energetic: {
    bg: "#ff4b2b",
    accent: "#ff416c",
    quote: "A hora de agir é agora. Sinta a energia fluir!",
  },
  focused: {
    bg: "#232931",
    accent: "#4ecca3",
    quote:
      "Elimine as distrações. O progresso é constante. O Sucesso é certeiro",
  },
  dreamy: {
    bg: "#4b0082",
    accent: "#ee82ee",
    quote: "Deixe sua imaginação voar além das nuvens.",
  },
};

const buttons = document.querySelectorAll(".mood-btn");
const orb = document.getElementById("orb");
const quote = document.getElementById("mood-quote");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const moodKey = button.getAttribute("data-mood");
    const config = moods[moodKey];

    // Atualiza as cores do corpo e do orbe
    document.body.style.backgroundColor = config.bg;
    orb.style.background = `radial-gradient(circle, ${config.accent}, transparent)`;

    // Atualiza a frase com um pequeno efeito de fade
    quote.style.opacity = 0;
    setTimeout(() => {
      quote.innerText = config.quote;
      quote.style.opacity = 1;
    }, 300);
  });
});
