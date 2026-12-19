const cardNumber = new URLSearchParams(window.location.hash.slice(1)).get("til");
const recipient = /^47[0-9]{8}$/.test(cardNumber ?? "") ? "+" + cardNumber : null;
const message = "Jeg er en smarting og løste oppgave. Nå er det på tide med gave! Løsningen var: ";

const form = document.querySelector("#guess");
const answer = document.querySelector("#answer");
const feedback = document.querySelector("#feedback");
const claim = document.querySelector("#claim");
const messageField = document.querySelector("#message");
const copyStatus = document.querySelector("#copy-status");
const puzzle = document.querySelector("#puzzle");
const reward = document.querySelector("#reward");
const puzzleStatus = document.querySelector("#puzzle-status");
const theme = themes[document.body.className];

// The Messages app accepts this single-recipient link format on current iOS versions.
if (recipient) {
  claim.href = "sms://" + recipient + ";?&body=" + encodeURIComponent(message);
  document.querySelector("#recipient").textContent = recipient;
} else {
  claim.hidden = true;
  document.querySelector("#claim-help").textContent =
    "Skann QR-koden på julekortet for å åpne meldingen med riktig mottaker.";
  document.querySelector("#recipient-help").hidden = true;
}
messageField.value = message;

startPicture({
  boardElement: document.querySelector("#board"),
  completedImage: document.querySelector("#completed-picture"),
  preview: document.querySelector("#preview-picture"),
  theme,
  onComplete() {
    if (theme.snippet) {
      document.querySelector("#python-snippet").textContent = theme.snippet.join("\n");
      puzzleStatus.textContent = "Hva returnerer gave()? Skriv inn ordet.";
    } else {
      document.querySelector("#picture-code").textContent = form.dataset.answer;
      document.querySelector("#picture-preview").hidden = true;
      puzzleStatus.textContent = "Bildet er ferdig. Finn koden i bildet.";
    }
    form.hidden = false;
    document.querySelector("#completed-picture").focus();
  },
});

function checkCode() {
  const code = answer.value.trim().toUpperCase();
  if (form.hidden || code !== form.dataset.answer) return false;
  reward.hidden = false;
  puzzle.classList.add("verified");
  puzzleStatus.textContent = "Riktig kode!";
  form.hidden = true;
  document.querySelector("#unlocked").focus();
  return true;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (checkCode()) return;
  feedback.textContent = theme.snippet
    ? "Ikke helt. Se på returverdien og prøv igjen."
    : "Ikke helt. Sjekk koden i bildet og prøv igjen.";
  answer.setAttribute("aria-invalid", "true");
  answer.focus();
});

answer.addEventListener("input", () => {
  feedback.textContent = "";
  answer.removeAttribute("aria-invalid");
  checkCode();
});

document.querySelector("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(message);
    copyStatus.textContent = "Meldingsteksten er kopiert.";
  } catch {
    messageField.focus();
    messageField.select();
    copyStatus.textContent = "Hold inne på teksten og velg Kopier.";
  }
});
