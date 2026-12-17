
function openVault() {
  if (localStorage.getItem("room404_active") !== "yes" ||
      localStorage.getItem("room404_failed") === "yes") {
    location.href = "failed.html";
    return;
  }

  const keys = JSON.parse(localStorage.getItem("room404_keys") || "[]");
  const count = keys.filter(k => k !== null && k !== undefined).length;

  if (count !== 5) {
    location.href = "room.html?level=" + (count + 1);
    return;
  }

  const entered = document.getElementById("vault-password").value.trim();
  const correctPassword = keys.join("");

  if (entered !== correctPassword) {
    localStorage.setItem("room404_fail_reason", "Incorrect vault password. Final security access denied.");
    localStorage.setItem("room404_failed", "yes");
    localStorage.setItem("room404_active", "no");
    location.href = "failed.html";
    return;
  }

  localStorage.setItem("room404_active", "no");
  location.href = "ending.html";
}
