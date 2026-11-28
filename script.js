// ===== Frågor =====
// Varje fråga har:  (frågan),  (4 alternativ) och  (index på rätt svar, 0-3)
const questions = [
  // ---------- HTML ----------
  { q: "What is the purpose of the HTML <canvas> element?", options: ["To draw graphics using JavaScript", "To display images", "To create navigation menus", "To style web pages"], answer: 0 },
  { q: "Which tag defines the largest heading?", options: ["<heading>", "<h6>", "<h1>", "<head>"], answer: 2 },
  { q: "Which attribute gives an image alternative text?", options: ["title", "alt", "src", "name"], answer: 1 },
  { q: "Which element creates a hyperlink?", options: ["<link>", "<href>", "<a>", "<url>"], answer: 2 },
  { q: "Which tag creates an unordered list?", options: ["<ol>", "<ul>", "<li>", "<list>"], answer: 1 },
  { q: "Which semantic element holds navigation links?", options: ["<nav>", "<navigate>", "<links>", "<section>"], answer: 0 },
  { q: "Which declaration starts an HTML5 document?", options: ["<!DOCTYPE html5>", "<html version=\"5\">", "<!DOCTYPE html>", "<!HTML5>"], answer: 2 },
  { q: "Which tag defines a table row?", options: ["<td>", "<tr>", "<th>", "<row>"], answer: 1 },
  { q: "Which input type hides the typed characters?", options: ["text", "secret", "hidden", "password"], answer: 3 },
  { q: "Which element defines a page or section footer?", options: ["<bottom>", "<footer>", "<end>", "<foot>"], answer: 1 },
  { q: "Which attribute makes a form field mandatory?", options: ["mandatory", "needed", "required", "validate"], answer: 2 },
  { q: "Which tag inserts a single line break?", options: ["<br>", "<lb>", "<break>", "<hr>"], answer: 0 },
  { q: "Which element embeds a video file?", options: ["<media>", "<movie>", "<video>", "<play>"], answer: 2 },
  { q: "Where should the <title> element be placed?", options: ["Inside <body>", "Inside <head>", "Inside <footer>", "After </html>"], answer: 1 },
  { q: "Which element creates a clickable button?", options: ["<button>", "<press>", "<btn>", "<action>"], answer: 0 },
  // ---------- CSS ----------
  { q: "Which property changes the text color?", options: ["font-color", "text-color", "color", "fg-color"], answer: 2 },
  { q: "Which selector targets the element with id \"main\"?", options: [".main", "#main", "*main", "@main"], answer: 1 },
  { q: "Which selector targets elements with class \"box\"?", options: ["#box", ".box", "box.", "&box"], answer: 1 },
  { q: "Which property adds space inside an element's border?", options: ["margin", "spacing", "padding", "border-spacing"], answer: 2 },
  { q: "Which property adds space outside an element's border?", options: ["margin", "padding", "gap", "outline"], answer: 0 },
  { q: "What does display: flex do?", options: ["Hides the element", "Creates a flexible one-dimensional layout", "Makes text bold", "Adds animations"], answer: 1 },
  { q: "Which property changes the background color?", options: ["bgcolor", "color-background", "background-color", "back-color"], answer: 2 },
  { q: "Which unit is relative to the root font size?", options: ["px", "rem", "pt", "cm"], answer: 1 },
  { q: "Which property rounds an element's corners?", options: ["corner-round", "border-radius", "round-border", "radius"], answer: 1 },
  { q: "Which position value keeps an element fixed relative to the viewport?", options: ["static", "relative", "absolute", "fixed"], answer: 3 },
  { q: "Which property controls the stacking order of elements?", options: ["z-index", "stack-order", "layer", "order-z"], answer: 0 },
  { q: "Which selector targets all <p> elements inside a <div>?", options: ["p div", "div p", "div.p", "div#p"], answer: 1 },
  { q: "Which property makes text italic?", options: ["text-italic", "font-slant", "text-style", "font-style"], answer: 3 },
  { q: "Which declaration creates a grid layout?", options: ["display: grid", "layout: grid", "grid: on", "position: grid"], answer: 0 },
  { q: "Which pseudo-class applies when the mouse is over an element?", options: [":over", ":mouse", ":hover", ":active"], answer: 2 }
];

// Hämta element från HTML 
const questionEl = document.getElementById("question");
const labelEl = document.getElementById("question-label");
const optionsEl = document.getElementById("options");
const scoreEl = document.getElementById("score");
const currentEl = document.getElementById("current");
const totalEl = document.getElementById("total");
const percentEl = document.getElementById("percent");
const fillEl = document.getElementById("progress-fill");
const counterEl = document.getElementById("counter");
const hintEl = document.getElementById("hint");
const nextBtn = document.getElementById("next");
const quizEl = document.getElementById("quiz");

//  Tillstånd 
let index = 0;   
let score = 0;   // antal rätt

totalEl.textContent = questions.length;

// Visar aktuell fråga
function showQuestion() {
  const item = questions[index];
  const number = String(index + 1).padStart(2, "0");

  labelEl.textContent = "QUESTION " + number;
  questionEl.textContent = item.q;
  optionsEl.innerHTML = "";
  nextBtn.hidden = true;
  hintEl.textContent = "Select an answer to continue";

  // Uppdatera progress
  const percent = Math.round(((index + 1) / questions.length) * 100);
  currentEl.textContent = index + 1;
  percentEl.textContent = percent + "%";
  fillEl.style.width = percent + "%";
  counterEl.textContent = (index + 1) + " / " + questions.length;

  // Skapa en knapp per svarsalternativ
  item.options.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.innerHTML = '<span class="letter">' + "ABCD"[i] + "</span><span></span>";
    btn.lastChild.textContent = text; // textContent så <tecken> visas korrekt
    btn.addEventListener("click", () => selectAnswer(i));
    optionsEl.appendChild(btn);
  });
}

// Hanterar när användaren väljer ett svar
function selectAnswer(chosen) {
  const correct = questions[index].answer;
  const buttons = optionsEl.querySelectorAll(".option");

  buttons.forEach((btn, i) => {
    btn.disabled = true;                              
    if (i === correct) btn.classList.add("correct");  
  });

  if (chosen === correct) {
    score++;
    scoreEl.textContent = score;
  } else {
    buttons[chosen].classList.add("wrong");           // markera fel svar rött
  }

  hintEl.textContent = chosen === correct ? "Correct!" : "Not quite.";
  nextBtn.textContent = index === questions.length - 1 ? "Finish" : "Next →";
  nextBtn.hidden = false;
}

// Går till nästa fråga eller visar resultat
nextBtn.addEventListener("click", () => {
  index++;
  if (index < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// Visar slutresultat med knapp för att starta om
function showResult() {
  quizEl.innerHTML =
    '<div class="result"><h2>Quiz complete!</h2>' +
    "<p>You scored " + score + " out of " + questions.length + ".</p>" +
    '<button class="next" id="restart">Try again</button></div>';
  nextBtn.hidden = true;
  hintEl.textContent = "Well done";
  document.getElementById("restart").addEventListener("click", () => location.reload());
}

// Starta quizet
showQuestion();