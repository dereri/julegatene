async function loadPuzzleFrontPageText() {
  try {
    const response = await fetch("front-page-text.json", { cache: "no-store" });
    if (!response.ok) return;

    const pages = await response.json();
    const content = pages?.[document.body.className];
    for (const element of document.querySelectorAll("[data-front-text]")) {
      const value = content?.[element.dataset.frontText];
      if (typeof value === "string") element.textContent = value;
    }
  } catch {
    // Keep the default page text available if the configuration fails to load.
  }
}

loadPuzzleFrontPageText();
