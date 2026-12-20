const cards = [
  { en: "I arrive at home.", pt: "Eu chego em casa.", group: "arrival" },
  { en: "You ask many things.", pt: "Você pergunta muitas coisas.", group: "pronouns" },
  { en: "He comes from Brazil.", pt: "Ele vem do Brasil.", group: "arrival" },
  { en: "She starts the joke.", pt: "Ela começa a piada.", group: "actions" },
  { en: "It breaks my car.", pt: "Isso quebra meu carro.", group: "objects" },
  { en: "We bring your books.", pt: "Nós trazemos seus livros.", group: "pronouns" },
  { en: "You guys buy cookies everyday.", pt: "Vocês compram cookies todos os dias.", group: "pronouns" },
  { en: "They call me.", pt: "Eles me chamam.", group: "pronouns" },
  { en: "Let's clean the room.", pt: "Vamos limpar a sala.", group: "actions" },
  { en: "I choose this one.", pt: "Eu escolho esse aqui.", group: "objects" },
  { en: "I want a cake.", pt: "Eu quero um bolo.", group: "objects" },
  { en: "You need to go.", pt: "Você precisa ir.", group: "pronouns" },
  { en: "He likes me.", pt: "Ele gosta de mim.", group: "pronouns" },
  { en: "She travels everyday.", pt: "Ela viaja todos os dias.", group: "arrival" },
  { en: "It runs fast.", pt: "Ele corre rápido.", group: "actions" },
  { en: "We love to cook.", pt: "Nós amamos cozinhar.", group: "actions" },
  { en: "You are nice guys.", pt: "Vocês são legais.", group: "pronouns" },
  { en: "They cry too much.", pt: "Eles choram muito.", group: "pronouns" },
  { en: "My book is good.", pt: "Meu livro é bom.", group: "objects" },
  { en: "Your car is fast.", pt: "Seu carro é rápido.", group: "objects" },
  { en: "John helped his daughter.", pt: "John ajudou a filha dele.", group: "pronouns" },
  { en: "Mary called her son.", pt: "Mary chamou o filho dela.", group: "pronouns" },
  { en: "Its house is small.", pt: "A casa dele é pequena.", group: "objects" },
  { en: "Our teacher is good.", pt: "Nosso professor é bom.", group: "pronouns" },
  { en: "Your tickets are here.", pt: "Seus ingressos estão aqui.", group: "objects" },
  { en: "Their son is intelligent.", pt: "O filho deles é inteligente.", group: "pronouns" },
  { en: "You hurt me.", pt: "Você me machuca.", group: "pronouns" },
  { en: "They love you.", pt: "Eles te amam.", group: "pronouns" },
  { en: "She loves him.", pt: "Ela ama ele.", group: "pronouns" },
  { en: "He loves her.", pt: "Ele ama ela.", group: "pronouns" },
  { en: "I want it.", pt: "Eu quero isso.", group: "objects" },
  { en: "They help us.", pt: "Eles nos ajudam.", group: "pronouns" },
  { en: "I will teach you guys.", pt: "Eu vou ensinar vocês.", group: "pronouns" },
  { en: "We think about them.", pt: "Nós pensamos sobre eles.", group: "pronouns" },
  { en: "Let's cancel the trip.", pt: "Vamos cancelar a viagem.", group: "arrival" },
  { en: "She closes the door.", pt: "Ela fecha a porta.", group: "objects" },
  { en: "They calm their brothers.", pt: "Eles acalmam os irmãos deles.", group: "pronouns" },
  { en: "I cook everyday.", pt: "Eu cozinho todos os dias.", group: "actions" },
  { en: "She cries all the time.", pt: "Ela chora o tempo todo.", group: "actions" },
  { en: "She cuts some trees.", pt: "Ela corta algumas árvores.", group: "objects" },
  { en: "I dance Samba.", pt: "Eu danço Samba.", group: "actions" },
  { en: "They date each other.", pt: "Eles se namoram.", group: "pronouns" },
  { en: "He depends on me.", pt: "Ele depende de mim.", group: "pronouns" },
  { en: "It needs water or it dies.", pt: "Ele precisa de água ou ele morre.", group: "objects" },
  { en: "You do many things.", pt: "Você faz muitas coisas.", group: "pronouns" },
  { en: "They dream every night.", pt: "Eles sonham todas as noites.", group: "actions" },
  { en: "She drinks a lot of water.", pt: "Ela bebe muita água.", group: "objects" },
  { en: "You drive a beautiful car.", pt: "Você dirige um carro lindo.", group: "objects" },
  { en: "He eats much food.", pt: "Ele come muita comida.", group: "actions" },
  { en: "She falls all the time.", pt: "Ela cai o tempo todo.", group: "actions" },
  { en: "You feel good things.", pt: "Você sente coisas boas.", group: "pronouns" },
  { en: "We find our books.", pt: "A gente encontra nossos livros.", group: "objects" },
  { en: "He finishes his homework.", pt: "Ele termina seu dever de casa.", group: "actions" },
  { en: "They fly too high.", pt: "Eles voam alto demais.", group: "actions" },
  { en: "I follow him on instagram.", pt: "Eu sigo ele no Instagram.", group: "pronouns" },
  { en: "He always forgets to tell me.", pt: "Ele sempre esquece de me contar.", group: "pronouns" },
  { en: "He gets a new car every year.", pt: "Ele consegue um carro novo todo ano.", group: "objects" },
  { en: "You give them a chance.", pt: "Você dá a eles uma chance.", group: "pronouns" },
  { en: "He goes to the mall.", pt: "Ele vai para o shopping.", group: "arrival" },
  { en: "It grows really fast.", pt: "Ele cresce realmente rápido.", group: "objects" },
  { en: "He has many dogs.", pt: "Ele tem muitos cachorros.", group: "objects" },
  { en: "She hears good things about him.", pt: "Ela ouve coisas boas sobre ele.", group: "pronouns" },
  { en: "They will help you.", pt: "Eles vão te ajudar.", group: "pronouns" },
  { en: "I hope to get a new job.", pt: "Eu espero conseguir um novo emprego.", group: "actions" }
];

const lessonConfig = [
  { number: 1, file: "StartLesson1.pdf", pages: [] },
  { number: 2, file: "Start-Lesson2.pdf", pages: [[6], [4], [9], [10]] },
  { number: 3, file: "Start-Lesson3.pdf", pages: [[3, 4], [6, 7], [9, 10], [11, 12], [14, 15], [18, 19]] },
  { number: 4, file: "Start-Lesson4.pdf", pages: [[5, 6], [7, 8], [9, 10]] },
  { number: 5, file: "Start-Lesson5.pdf", pages: [[3, 4], [5, 6], [7, 8], [9, 10], [11, 12], [15, 16], [17, 18], [19, 20], [21, 22], [23, 24], [25, 26], [30, 31], [31, 38], [34, 35], [36, 37]] },
  { number: 6, file: "Start-Lesson6.pdf", pages: [[2]] },
  { number: 7, file: "Start-Lesson7.pdf", pages: [[3, 4], [8, 9], [12, 13], [18, 19]] },
  { number: 8, file: "Start-Lesson8.pdf", pages: [[5, 6], [7, 8], [9, 10], [16, 17], [18, 19], [20, 21], [22, 23], [24, 25], [26, 27], [28, 31]] },
  { number: 9, file: "Start-Lesson9.pdf", pages: [[9]] },
  { number: 10, file: "Start-Lesson10.pdf", pages: [[3, 4], [5, 9], [8, 9], [10, 11], [13, 14], [15, 16], [17, 18], [19, 20], [21, 22], [23, 24], [24, 26], [28, 29]], dynamicPages: [5, 9, 10, 11] },
  { number: 11, file: "Start-Lesson11.pdf", pages: [[5, 6], [7, 8], [9, 10], [11, 12], [15, 16], [17, 18], [19, 20]] },
  { number: 12, file: "Start-Lesson12.pdf", pages: [[2, 3], [4, 5], [6, 9], [11]] },
  { number: 13, file: "Start-Lesson13.pdf", pages: [[3, 4], [7, 8], [11, 12], [15, 16]] },
  { number: 14, file: "Start-Lesson14.pdf", pages: [[5, 6], [7, 8], [9, 10], [11, 12]] }
];

const state = {
  activeCards: [...cards],
  index: 0,
  lessonNumber: 1,
  mastered: new Set(JSON.parse(localStorage.getItem("lexis-mastered") || "[]"))
};

const els = {
  english: document.getElementById("englishText"),
  portuguese: document.getElementById("portugueseText"),
  position: document.getElementById("cardPosition"),
  mastered: document.getElementById("masteredCount"),
  feedback: document.getElementById("feedback"),
  speak: document.getElementById("speakButton"),
  listen: document.getElementById("listenButton"),
  previous: document.getElementById("previousButton"),
  next: document.getElementById("nextButton"),
  dots: document.getElementById("pageDots"),
  progress: document.getElementById("progressFill"),
  progressPercent: document.getElementById("progressPercent"),
  total: document.getElementById("totalCount"),
  title: document.getElementById("lessonTitle"),
  lessonMenu: document.getElementById("lessonMenu")
};

function formatPageLabel(pages) {
  return pages.length === 1 ? `Página ${pages[0]}` : `Páginas ${pages[0]}–${pages[pages.length - 1]}`;
}

function currentDateText() {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const year = now.getFullYear();
  const monthName = now.toLocaleDateString("pt-BR", { month: "long" });
  return `Hoje: ${day}/${month}/${year} · Dia do sistema: ${day} · Mês do sistema: ${monthName}`;
}

function createLessonCards(lesson) {
  if (!lesson.pages.length) return [...cards];
  return (window.lessonData?.[String(lesson.number)] || []).map(card => {
    const copy = { ...card };
    if (copy.dynamic === "day") copy.pt = currentDateText();
    if (copy.dynamic === "month") {
      copy.pt = `Mês do sistema: ${new Date().toLocaleDateString("pt-BR", { month: "long" })}`;
    }
    return copy;
  });
}

function renderLessonMenu() {
  els.lessonMenu.innerHTML = "";
  lessonConfig.forEach(lesson => {
    const button = document.createElement("button");
    button.className = `nav-item${lesson.number === state.lessonNumber ? " active" : ""}`;
    button.dataset.lesson = String(lesson.number);
    button.innerHTML = `
      <span class="nav-icon">${String(lesson.number).padStart(2, "0")}</span>
      <span>Lesson ${String(lesson.number).padStart(2, "0")}</span>
      <span class="nav-count">${lesson.number === 1 ? cards.length : (window.lessonData?.[String(lesson.number)]?.length || 0)}</span>
    `;
    button.addEventListener("click", () => selectLesson(lesson.number));
    els.lessonMenu.appendChild(button);
  });
}

function selectLesson(number) {
  const lesson = lessonConfig.find(item => item.number === number);
  if (!lesson) return;
  state.lessonNumber = number;
  state.activeCards = createLessonCards(lesson);
  state.index = 0;
  document.querySelector(".eyebrow").textContent = `Flashcards · Lesson ${String(number).padStart(2, "0")}`;
  els.title.textContent = number === 1 ? "Prática completa" : `Material da Lesson ${String(number).padStart(2, "0")}`;
  renderLessonMenu();
  render();
}

function normalize(text) {
  return text.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\blets\b/g, "let us")
    .replace(/\s+/g, " ")
    .trim();
}

function levenshtein(a, b) {
  const matrix = Array.from({ length: b.length + 1 }, (_, i) => [i]);
  for (let i = 0; i <= a.length; i++) matrix[0][i] = i;
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      matrix[i][j] = b[i - 1] === a[j - 1]
        ? matrix[i - 1][j - 1]
        : Math.min(matrix[i - 1][j - 1] + 1, matrix[i][j - 1] + 1, matrix[i - 1][j] + 1);
    }
  }
  return matrix[b.length][a.length];
}

function similarity(a, b) {
  if (!a || !b) return 0;
  return 1 - levenshtein(a, b) / Math.max(a.length, b.length);
}

function render() {
  const card = state.activeCards[state.index];
  els.english.textContent = card.en;
  els.portuguese.textContent = card.pt;
  els.position.textContent = `Frase ${state.index + 1} de ${state.activeCards.length}`;
  els.feedback.textContent = "";
  els.feedback.className = "feedback";
  renderDots();
  updateProgress();
}

function renderDots() {
  els.dots.innerHTML = "";
  state.activeCards.forEach((card, index) => {
    const dot = document.createElement("button");
    dot.className = "page-dot";
    dot.setAttribute("aria-label", `Ir para a frase ${index + 1}`);
    if (index === state.index) dot.classList.add("active");
    if (state.mastered.has(card.en)) dot.classList.add("done");
    dot.addEventListener("click", () => {
      state.index = index;
      render();
    });
    els.dots.appendChild(dot);
  });
}

function updateProgress() {
  const mastered = state.activeCards.filter(card => state.mastered.has(card.en)).length;
  const percent = state.activeCards.length ? Math.round(mastered / state.activeCards.length * 100) : 0;
  els.mastered.textContent = `${mastered} dominada${mastered === 1 ? "" : "s"}`;
  els.progressPercent.textContent = `${percent}%`;
  els.progress.style.width = `${percent}%`;
  if (els.total) els.total.textContent = state.activeCards.length;
}

function speakCard() {
  if (!("speechSynthesis" in window)) {
    els.feedback.textContent = "Seu navegador não suporta áudio.";
    els.feedback.className = "feedback retry";
    return;
  }
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(state.activeCards[state.index].en);
  utterance.lang = "en-US";
  utterance.rate = 0.82;
  speechSynthesis.speak(utterance);
}

function practicePronunciation() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    els.feedback.textContent = "Reconhecimento de voz não disponível neste navegador.";
    els.feedback.className = "feedback retry";
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;

  els.speak.classList.add("listening");
  els.feedback.textContent = "Ouvindo... fale a frase completa";
  els.feedback.className = "feedback listening";

  recognition.onresult = event => {
    const alternatives = [];
    for (let i = 0; i < event.results[0].length; i++) {
      alternatives.push(normalize(event.results[0][i].transcript));
    }
    const target = normalize(state.activeCards[state.index].en);
    const best = Math.max(...alternatives.map(text => similarity(text, target)));

    els.speak.classList.remove("listening");
    if (best >= 0.72) {
      const card = state.activeCards[state.index];
      state.mastered.add(card.en);
      localStorage.setItem("lexis-mastered", JSON.stringify([...state.mastered]));
      els.feedback.textContent = `Muito bem! Pronúncia reconhecida: “${event.results[0][0].transcript}”`;
      els.feedback.className = "feedback success";
      renderDots();
      updateProgress();
      setTimeout(() => {
        if (state.index < state.activeCards.length - 1) {
          state.index++;
          render();
        } else {
          els.feedback.textContent = "Aula concluída! Você dominou todas as frases desta página.";
          els.feedback.className = "feedback success";
        }
      }, 1100);
    } else {
      els.feedback.textContent = `Ainda não. Você disse: “${event.results[0][0].transcript}”. Tente novamente.`;
      els.feedback.className = "feedback retry";
    }
  };

  recognition.onerror = event => {
    els.speak.classList.remove("listening");
    els.feedback.textContent = event.error === "not-allowed"
      ? "Permita o acesso ao microfone e tente novamente."
      : "Não consegui ouvir. Tente falar mais perto do microfone.";
    els.feedback.className = "feedback retry";
  };

  recognition.onend = () => els.speak.classList.remove("listening");
  recognition.start();
}

els.listen.addEventListener("click", speakCard);
els.speak.addEventListener("click", practicePronunciation);
els.previous.addEventListener("click", () => {
  state.index = state.index === 0 ? state.activeCards.length - 1 : state.index - 1;
  render();
});
els.next.addEventListener("click", () => {
  state.index = state.index === state.activeCards.length - 1 ? 0 : state.index + 1;
  render();
});

document.getElementById("firstPage").addEventListener("click", () => {
  state.index = 0;
  render();
});
document.getElementById("lastPage").addEventListener("click", () => {
  state.index = state.activeCards.length - 1;
  render();
});

document.getElementById("shuffleButton").addEventListener("click", () => {
  for (let i = state.activeCards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [state.activeCards[i], state.activeCards[j]] = [state.activeCards[j], state.activeCards[i]];
  }
  state.index = 0;
  render();
});

renderLessonMenu();

document.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") els.next.click();
  if (event.key === "ArrowLeft") els.previous.click();
  if (event.key === " ") {
    event.preventDefault();
    els.listen.click();
  }
});

render();