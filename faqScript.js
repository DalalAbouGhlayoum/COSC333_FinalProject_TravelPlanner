let faqQuestions = document.querySelectorAll(".faqQuestion");

faqQuestions.forEach((button) => {
  button.addEventListener("click", () => {
    let currentItem = button.closest(".faqItem");
    if (!currentItem) return;

    let isOpen = currentItem.classList.contains("open");
    currentItem.classList.toggle("open", !isOpen);
    button.setAttribute("aria-expanded", String(!isOpen));
  });
});