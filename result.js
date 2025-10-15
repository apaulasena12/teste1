function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  const total = questions.length;
  const errors = total - score;
  const percent = Math.round((score / total) * 100);

  let message = "";
  if (percent >= 80) message = "Excelente!";
  else if (percent >= 50) message = "Bom desempenho!";
  else message = "Precisa melhorar!";

  document.getElementById("user-result").innerHTML = `
    <strong>${username}</strong>, você acertou <strong>${score}</strong> de <strong>${total}</strong> questões.<br>
    Aproveitamento: <strong>${percent}%</strong> – ${message}
  `;

  const ctx = document.getElementById("resultChart").getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Acertos", "Erros"],
      datasets: [{
        label: "Resultado",
        data: [score, errors],
        backgroundColor: ["#007bff", "#b0c4de"],
      }],
    },
    options: {
      scales: {
        y: { beginAtZero: true, ticks: { stepSize: 1 } }
      }
    }
  });
}