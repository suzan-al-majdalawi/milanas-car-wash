
async function loadHTML(elementId, file) {
  try {
    const response = await fetch(file);

    if (!response.ok) {
      throw new Error(`Kunde inte ladda ${file}`);
    }

    const html = await response.text();
    document.getElementById(elementId).innerHTML = html;

  } catch (error) {
    console.error(error);
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  await Promise.all([
    loadHTML("header-placeholder", "header.html"),
    loadHTML("footer-placeholder", "footer.html")
  ]);
});
