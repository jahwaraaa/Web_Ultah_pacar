const questions = [
  "Apa yang paling kamu rasakan hari ini?",
  "Kalau aku jadi hujan, kamu mau berteduh atau tetap jalan?",
  "Apa kenangan paling kamu ingat?",
  "Kalau kita ketemu sekarang, mau ngapain?",
  "Apa arti aku buat kamu?",
  "Hal kecil apa yang bikin kamu senyum?"
];

let index = 0;

function login() {
  const name = document.getElementById("name").value.trim().toLowerCase();
  const pass = document.getElementById("pass").value.trim();

  if (name === "nadya" && pass === "24052006") {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("chatBox").style.display = "block";
    document.getElementById("music").play().catch(()=>{});
    nextQuestion();
  } else {
    alert("Salah login");
  }
}

function nextQuestion() {
  const chat = document.getElementById("chatBox");

  if (index >= questions.length) {
    document.getElementById("inputBox").style.display = "none";
    document.getElementById("card").style.display = "block";
    return;
  }

  const q = document.createElement("div");
  q.className = "bubble";
  q.innerText = questions[index];
  chat.appendChild(q);

  document.getElementById("inputBox").style.display = "block";
}

function sendAnswer() {
  const input = document.getElementById("answerInput");
  const chat = document.getElementById("chatBox");

  if (input.value.trim() === "") return;

  const a = document.createElement("div");
  a.className = "bubble me";
  a.innerText = input.value;
  chat.appendChild(a);

  input.value = "";

  document.getElementById("inputBox").style.display = "none";

  index++;

  setTimeout(nextQuestion, 800);
}