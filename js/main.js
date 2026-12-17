
const openingWords = ["HELLO.", "WELCOME.", "YOU ARE NOT SUPPOSED TO BE HERE.", "ROOM 404 IS NOW ACTIVE."];
const opening = document.getElementById("opening");

if (opening) {
  let line = 0;
  function showLine() {
    if (line >= openingWords.length) return;
    const words = openingWords[line].split(" ");
    let i = 0;
    opening.textContent = "";
    const interval = setInterval(() => {
      opening.textContent += (i ? " " : "") + words[i];
      i++;
      if (i >= words.length) {
        clearInterval(interval);
        line++;
        setTimeout(showLine, 850);
      }
    }, 350);
  }
  showLine();
}

function startGame() {
  localStorage.clear();
  localStorage.setItem("room404_active", "yes");
  localStorage.setItem("room404_deadline", Date.now() + 15 * 60 * 1000);
  localStorage.setItem("room404_keys", JSON.stringify([null,null,null,null,null]));
  localStorage.setItem("room404_level", "1");
  localStorage.setItem("room404_failed", "no");
  location.href = "room.html?level=1";
}

function resetGame() {
  localStorage.clear();
  location.href = "index.html";
}
