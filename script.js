// Animate skill bars when scrolling into view
window.addEventListener("scroll", () => {
  const skills = document.querySelectorAll(".progress");
  const triggerPoint = window.innerHeight * 0.8;

  skills.forEach(skill => {
    const rect = skill.getBoundingClientRect();
    if (rect.top < triggerPoint) {
      if (skill.classList.contains("html")) skill.style.width = "95%";
      if (skill.classList.contains("react")) skill.style.width = "85%";
      if (skill.classList.contains("js")) skill.style.width = "90%";
    }
  });
});

// Reveal portfolio cards on scroll
const cards = document.querySelectorAll(".work-card");

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.85;
  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    if (cardTop < triggerBottom) {
      card.classList.add("show");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
