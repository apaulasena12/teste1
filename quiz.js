const questions = [
  {
    question: "O que significa HTML?",
    options: [
      "HyperText Markup Language",
      "Hyper Transfer Markup Language",
      "HighText Machine Language",
      "HyperText Multiple Language"
    ],
    answer: 0
  },
  {
    question: "Qual é a função principal do CSS?",
    options: [
      "Executar códigos",
      "Criar banco de dados",
      "Estilizar páginas web",
      "Gerar gráficos"
    ],
    answer: 2
  },
  {
    question: "O que é JavaScript?",
    options: [
      "Linguagem de marcação",
      "Linguagem de estilo",
      "Linguagem de programação",
      "Banco de dados"
    ],
    answer: 2
  },
  {
    question: "O que é um algoritmo?",
    options: [
      "Um tipo de hardware",
      "Uma sequência de passos para resolver um problema",
      "Um programa pronto",
      "Um erro no código"
    ],
    answer: 1
  },
  {
    question: "Qual é o sistema operacional desenvolvido pela Microsoft?",
    options: ["Linux", "macOS", "Android", "Windows"],
    answer: 3
  },
  {
    question: "O que é um banco de dados?",
    options: [
      "Um tipo de programa antivírus",
      "Um conjunto organizado de informações",
      "Um dispositivo de entrada",
      "Um navegador web"
    ],
    answer: 1
  },
  {
    question: "O que é o Python?",
    options: [
      "Um sistema operacional",
      "Um servidor web",
      "Uma linguagem de programação",
      "Um editor de texto"
    ],
    answer: 2
  },
  {
    question: "O que significa a sigla CPU?",
    options: [
      "Central Process Unit",
      "Central Processing Unit",
      "Computer Personal Unit",
      "Control Processing Utility"
    ],
    answer: 1
  },
  {
    question: "Qual é o navegador desenvolvido pela Google?",
    options: ["Safari", "Edge", "Firefox", "Chrome"],
    answer: 3
  },
  {
    question: "O que é um software?",
    options: [
      "Parte física do computador",
      "Conjunto de instruções que comandam o hardware",
      "Um tipo de vírus",
      "Um componente elétrico"
    ],
    answer: 1
  },
  {
    question: "O que é um byte?",
    options: [
      "Um programa de computador",
      "Uma unidade de armazenamento de dados",
      "Um tipo de processador",
      "Um componente da placa-mãe"
    ],
    answer: 1
  },
  {
    question: "Qual destas é uma linguagem de programação orientada a objetos?",
    options: ["HTML", "CSS", "Java", "SQL"],
    answer: 2
  },
  {
    question: "Qual destas é uma linguagem usada para bancos de dados?",
    options: ["SQL", "C++", "Python", "HTML"],
    answer: 0
  },
  {
    question: "O que significa URL?",
    options: [
      "Uniform Resource Locator",
      "Universal Resource Link",
      "Uniform Routing List",
      "Universal Reference Link"
    ],
    answer: 0
  },
  {
    question: "O que é um IP?",
    options: [
      "Um tipo de navegador",
      "Um identificador de rede na internet",
      "Um sistema operacional",
      "Um comando do Windows"
    ],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;
let username = "";

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const usernameInput = document.getElementById("username");
const quizScreen = document.getElementById("quiz-screen");
const startScreen = document.getElementById("start-screen");
const resultScreen = document.getElementById("result-screen");
const questionContainer = document.getElementById("question-container");

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", () => location.reload());

function startQuiz() {
  username = usernameInput.value.trim();
  if (username === "") {
    alert("Digite seu nome para começar!");
    return;
  }
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  const q = questions[currentQuestion];
 questionContainer.innerHTML = `
  <h2>${q.question}</h2>
  ${q.options
    .map(
      (opt, i) =>
        `<div class="option" onclick="selectOption(this, ${i})">${opt}</div>`
    )
    .join("")}
`;
}

function selectOption(selected, index) {
  const options = document.querySelectorAll(".option");
  options.forEach(opt => opt.classList.remove("selected"));
  selected.classList.add("selected");
  selected.dataset.index = index;
  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  const selected = document.querySelector(".option.selected");
  if (!selected) {
    alert("Selecione uma resposta!");
    return;
  }

  const answer = parseInt(selected.dataset.index);
  if (answer === questions[currentQuestion].answer) score++;

  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
    nextBtn.classList.add("hidden");
  } else {
    showResult();
  }
}