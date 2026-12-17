
const puzzles = [
 {
  title:"THE HIDDEN NUMBER",
  code:"SECURITY LEVEL 01 // MATHEMATICS",
  story:"A message has been left on the control terminal. Find the missing value.",
  question:"A machine doubles a number and adds 8. The final result is 56. What was the original number?",
  hint:"Subtract 8 first, then divide by 2.",
  answer:"24", digit:"6"
 },
 {
  title:"THE COLOUR SEQUENCE",
  code:"SECURITY LEVEL 02 // PATTERN ANALYSIS",
  story:"The laboratory lights are flashing in a repeating pattern.",
  question:"RED → BLUE → RED → BLUE → RED → ?  Which colour comes next?",
  hint:"The two colours take turns.",
  answer:"blue", digit:"2"
 },
 {
  title:"THE DETECTIVE FILE",
  code:"SECURITY LEVEL 03 // LOGICAL REASONING",
  story:"One scientist has the access card. Exactly ONE of these statements is true.",
  question:"Asha says: 'Ben has the card.'<br>Ben says: 'Chris has the card.'<br>Chris says: 'Ben has the card.'<br><br>Who has the card?",
  hint:"Test each person's name and count how many statements become true.",
  answer:"chris", digit:"3"
 },
 {
  title:"THE MYSTERY WHEEL",
  code:"SECURITY LEVEL 04 // RANDOMIZED SYSTEM",
  story:"The system has generated a secret number. Spin the wheel to reveal it.",
  question:"Spin the wheel and enter the number displayed.",
  hint:"Press SPIN. The number shown is your answer.",
  answer:null, digit:null
 },
 {
  title:"THE SECRET MESSAGE",
  code:"SECURITY LEVEL 05 // FINAL ANALYSIS",
  story:"The final terminal contains a scrambled security word.",
  question:"Unscramble these letters to identify the place where valuable objects are stored: T A U L V.",
  hint:"It is the place you are trying to unlock.",
  answer:"vault", digit:"4"
 }
];

const params = new URLSearchParams(location.search);
const level = Number(params.get("level"));
const keys = JSON.parse(localStorage.getItem("room404_keys") || "[]");
let wheelNumber = null;

function fail(reason) {
  localStorage.setItem("room404_failed", "yes");
  localStorage.setItem("room404_active", "no");
  localStorage.setItem("room404_fail_reason", reason);
  location.href = "failed.html";
}

function completedCount() {
  return keys.filter(k => k !== null && k !== undefined).length;
}

if (localStorage.getItem("room404_active") !== "yes" ||
    localStorage.getItem("room404_failed") === "yes") {
  location.href = "failed.html";
}

if (!Number.isInteger(level) || level < 1 || level > 5 ||
    level !== Number(localStorage.getItem("room404_level"))) {
  location.href = "index.html";
}

function renderProgress() {
  const count = completedCount();
  document.getElementById("progress-text").textContent = count + " / 5 COMPLETE";
  document.getElementById("progress-bar").style.width = (count / 5 * 100) + "%";
  document.getElementById("level-list").innerHTML =
    puzzles.map((p,i) => {
      let status = keys[i] != null ? "done" : (i+1 === level ? "current" : "");
      let label = keys[i] != null ? "✓ COMPLETE" : (i+1 === level ? "● ACTIVE" : "🔒 LOCKED");
      return `<div class="level-item ${status}">LEVEL ${i+1} — ${label}</div>`;
    }).join("");
}

function loadPuzzle() {
  const p = puzzles[level-1];
  document.getElementById("level-label").textContent = "SECURITY LEVEL 0" + level;
  document.getElementById("room-code").textContent = p.code;
  document.getElementById("puzzle-title").textContent = p.title;
  document.getElementById("puzzle-story").textContent = p.story;
  document.getElementById("puzzle-content").innerHTML =
    `<div class="question">${p.question}</div>` +
    (level === 4
      ? `<button class="btn" onclick="spinWheel()">SPIN THE WHEEL</button>
         <div id="wheel-result" class="question" style="color:#00e5ff"></div>
         <input id="answer" class="answer-input" placeholder="ENTER NUMBER" inputmode="numeric">`
      : `<input id="answer" class="answer-input" placeholder="TYPE YOUR ANSWER" autocomplete="off">`);
  renderProgress();
}

function showHint() {
  document.getElementById("hint-text").textContent = puzzles[level-1].hint;
}

function spinWheel() {
  wheelNumber = Math.floor(Math.random() * 9) + 1;
  document.getElementById("wheel-result").textContent = "GENERATED NUMBER: " + wheelNumber;
}

function submitAnswer() {
  const value = document.getElementById("answer").value.trim().toLowerCase();
  const p = puzzles[level-1];

  if (level === 4 && wheelNumber === null) {
    document.getElementById("status-message").textContent = "SPIN THE WHEEL FIRST.";
    return;
  }

  const correct = level === 4 ? value === String(wheelNumber) : value === p.answer;

  if (!correct) {
    fail("Incorrect answer at Security Level 0" + level + ". The system rejected your response.");
    return;
  }

  const digit = level === 4 ? String(wheelNumber) : p.digit;
  keys[level-1] = digit;
  localStorage.setItem("room404_keys", JSON.stringify(keys));
  localStorage.setItem("room404_level", String(level + 1));

  if (completedCount() === 5) {
    location.href = "vault.html";
  } else {
    location.href = "room.html?level=" + (level + 1);
  }
}

function updateTimer() {
  const deadline = Number(localStorage.getItem("room404_deadline"));
  const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  document.getElementById("timer").textContent =
    String(mins).padStart(2,"0") + ":" + String(secs).padStart(2,"0");

  if (remaining <= 0) fail("TIME EXPIRED. You ran out of time.");
}

loadPuzzle();
updateTimer();
setInterval(updateTimer, 1000);
