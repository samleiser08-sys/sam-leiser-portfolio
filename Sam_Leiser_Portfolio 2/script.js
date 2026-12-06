'use strict';
const themeButton = document.querySelector('.theme-toggle');
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const dialog = document.querySelector('#project-dialog');
const projectInfo = {
  word: {title: 'Word Guessing Game', description: 'A React coursework project with a controlled text input, stored previous guesses, letter-by-letter color hints and a congratulations message when the correct word is entered.'},
  database: {title: 'Relational Database & ERD', description: 'A MySQL Workbench project focused on designing related tables, identifying primary and foreign keys, applying crow’s-foot relationships and organizing data using third normal form.'},
  members: {title: 'Member Management Interface', description: 'A front-end coursework application supporting adding, editing, deleting, searching and sorting members, with browser localStorage used to persist records.'}
};
function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  themeButton.textContent = dark ? '☀' : '☾';
  themeButton.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  try { localStorage.setItem('sam-portfolio-theme', dark ? 'dark' : 'light'); } catch (_) {}
}
try { setTheme(localStorage.getItem('sam-portfolio-theme') === 'dark'); } catch (_) { setTheme(false); }
themeButton.addEventListener('click', () => setTheme(!document.body.classList.contains('dark')));
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  navLinks.classList.toggle('open', !expanded);
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('skills-visible'); observer.unobserve(entry.target); } });
  }, { threshold: 0.15 });
  observer.observe(document.querySelector('#skills'));
} else { document.querySelector('#skills').classList.add('skills-visible'); }
document.querySelectorAll('.project-details').forEach(button => button.addEventListener('click', () => {
  const project = projectInfo[button.dataset.project];
  if (!project) return;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-description').textContent = project.description;
  if (typeof dialog.showModal === 'function') dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
document.querySelector('.dialog-done').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.querySelector('#print-resume').addEventListener('click', () => window.print());
document.querySelector('#year').textContent = new Date().getFullYear();
