document.getElementById('year').textContent = new Date().getFullYear();

const birthYear = 2000;
const ageSpan = document.getElementById('age');
if (ageSpan) {
    const now = new Date();
    const age = now.getFullYear() - birthYear;
    ageSpan.textContent = age + ' лет';
}

const toggleBtn = document.getElementById('themeToggle');
toggleBtn?.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
});

const style = document.createElement('style');
style.innerHTML = `
  body.light-theme {
    background: #f4f4f5;
    color: #020617;
  }
  body.light-theme .site-header {
    background: rgba(255,255,255,0.9);
    border-bottom-color: #e4e4e7;
  }
  body.light-theme .card {
    background: #ffffff;
    border-color: #e4e4e7;
    box-shadow: 0 10px 30px rgba(15,23,42,0.08);
  }
  body.light-theme .site-footer {
    border-top-color: #e4e4e7;
  }
`;
document.head.appendChild(style);
