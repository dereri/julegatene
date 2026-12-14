const cardNumber = new URLSearchParams(window.location.hash.slice(1)).get("til");
const recipient = /^47[0-9]{8}$/.test(cardNumber ?? "") ? "+" + cardNumber : null;
const message = "Jeg er en smarting og løste oppgave. Nå er det på tide med gave! Løsningen var: ";

const form = document.querySelector("#guess");
const answer = document.querySelector("#answer");
const feedback = document.querySelector("#feedback");
const claim = document.querySelector("#claim");
const messageField = document.querySelector("#message");
const copyStatus = document.querySelector("#copy-status");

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

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (answer.value.trim().toUpperCase() !== form.dataset.answer) {
    feedback.textContent = "Ikke helt. Prøv igjen!";
    answer.setAttribute("aria-invalid", "true");
    answer.focus();
    answer.select();
    return;
  }

  document.querySelector("#puzzle").hidden = true;
  document.querySelector("#reward").hidden = false;
  document.querySelector("#unlocked").focus();
});

answer.addEventListener("input", () => {
  feedback.textContent = "";
  answer.removeAttribute("aria-invalid");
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
