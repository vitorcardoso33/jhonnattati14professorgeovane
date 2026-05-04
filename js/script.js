const revealElements = document.querySelectorAll('.reveal');

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.86;

  revealElements.forEach((element) => {
    const top = element.getBoundingClientRect().top;
    if (top < triggerBottom) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.style.background = 'rgba(4, 7, 18, 0.9)';
    navbar.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.28)';
  } else {
    navbar.style.background = 'rgba(5, 9, 20, 0.72)';
    navbar.style.boxShadow = 'none';
  }
});
