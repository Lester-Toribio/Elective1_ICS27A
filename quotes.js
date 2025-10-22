

const quotes = [
  "“Barbiel, my trusted steed, we ride once more!”",
  "“Only the brave deserve to stand beside me.”",
  "“Even in death, I shall protect the kingdom.”",
  "“The battlefield is my home.”",
  "“No one escapes the blade of honor.”",
  "“Justice rides with me.”",
  "“The war never ends — it merely changes its form.”",
  "“Sigma boi.”",
  "“Ma'am Libog kaayo huhu.”"
];

document.addEventListener("DOMContentLoaded", () => {
  const quoteText = document.getElementById("quote");
  const button = document.getElementById("new-quote");

  let currentIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[currentIndex];

  button.addEventListener("click", () => {
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * quotes.length);
    } while (nextIndex === currentIndex);

   
    quoteText.style.opacity = 0;
    setTimeout(() => {
      quoteText.textContent = quotes[nextIndex];
      quoteText.style.opacity = 1;
      currentIndex = nextIndex;
    }, 400);
  });
});
