/* Практическая работа: интерактивность компонентов сайта «ЛИНИЯ». */

function initMenu() {
  const header = document.querySelector('[data-js="menu"]');
  if (!header) return;
  const toggle = header.querySelector('[data-menu-toggle]');
  const links = header.querySelectorAll('.nav a');
  if (!toggle) return;

  function setMenuState(isOpen) {
    header.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    toggle.textContent = isOpen ? '×' : '☰';
  }
  toggle.addEventListener('click', () => setMenuState(toggle.getAttribute('aria-expanded') !== 'true'));
  links.forEach((link) => link.addEventListener('click', () => setMenuState(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuState(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) setMenuState(false);
  });
}

function initTabs() {
  const section = document.querySelector('[data-js="portfolio"]');
  if (!section) return;
  const tabs = section.querySelectorAll('[role="tab"]');
  const panel = section.querySelector('[role="tabpanel"]');
  const cards = section.querySelectorAll('[data-category]');
  if (!tabs.length || !panel) return;

  function activateTab(tab) {
    const filter = tab.dataset.filter;
    tabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);
    panel.hidden = false;
    cards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      const next = tabs[(index + direction + tabs.length) % tabs.length];
      next.focus();
      activateTab(next);
    });
  });
  activateTab(section.querySelector('[aria-selected="true"]') || tabs[0]);
}

function initAccordion() {
  const section = document.querySelector('[data-js="questions"]');
  if (!section) return;
  const triggers = section.querySelectorAll('.accordion-trigger');
  triggers.forEach((trigger) => {
    const panel = document.getElementById(trigger.getAttribute('aria-controls'));
    if (!panel) return;
    trigger.addEventListener('click', () => {
      const shouldOpen = trigger.getAttribute('aria-expanded') !== 'true';
      triggers.forEach((other) => {
        const otherPanel = document.getElementById(other.getAttribute('aria-controls'));
        other.setAttribute('aria-expanded', 'false');
        const icon = other.querySelector('span');
        if (icon) icon.textContent = '＋';
        if (otherPanel) otherPanel.hidden = true;
      });
      trigger.setAttribute('aria-expanded', String(shouldOpen));
      panel.hidden = !shouldOpen;
      const icon = trigger.querySelector('span');
      if (icon) icon.textContent = shouldOpen ? '−' : '＋';
    });
  });
}

function initSlider() {
  const root = document.querySelector('[data-js="slider"]');
  if (!root) return;
  const track = root.querySelector('.slider-track');
  const slides = root.querySelectorAll('.slide');
  const dots = root.querySelectorAll('.slider-dot');
  const arrows = root.querySelectorAll('[data-direction]');
  const counter = root.querySelector('[data-slide-counter]');
  if (!track || !slides.length) return;
  let current = 0;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    slides.forEach((slide, i) => {
      slide.setAttribute('aria-hidden', String(i !== current));
    });
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-current', active ? 'true' : 'false');
      dot.setAttribute('aria-label', `Слайд ${i + 1}${active ? ', текущий' : ''}`);
    });
    if (counter) counter.textContent = `${current + 1} / ${slides.length}`;
  }
  arrows.forEach((button) => button.addEventListener('click', () => showSlide(current + Number(button.dataset.direction))));
  dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)));
  showSlide(0);
}

function initProjectDialog() {
  const dialog = document.querySelector('[data-project-dialog]');
  const openButton = document.querySelector('[data-dialog-open]');
  const closeButton = document.querySelector('[data-dialog-close]');
  if (!dialog || !openButton) return;
  openButton.addEventListener('click', () => dialog.showModal());
  if (closeButton) closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => openButton.focus());
}

function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  const message = document.querySelector('[data-form-message]');
  if (!form || !message) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const description = form.elements.message.value.trim();
    const consent = form.elements.consent.checked;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const errors = [];
    if (!name) errors.push('Укажите имя.');
    if (!email) errors.push('Укажите email.');
    else if (!emailPattern.test(email)) errors.push('Проверьте формат email.');
    if (!description) errors.push('Опишите задачу.');
    if (!consent) errors.push('Необходимо согласие на обработку данных.');
    if (errors.length) {
      message.textContent = errors.join(' ');
      message.classList.remove('is-success');
      message.classList.add('is-error');
      return;
    }
    message.textContent = `Спасибо, ${name}! Все поля заполнены корректно. Это учебная демонстрация — форма не отправляет данные на сервер.`;
    message.classList.remove('is-error');
    message.classList.add('is-success');
    form.reset();
  });
}

function initCookieNotice() {
  const notice = document.querySelector('#cookie-notice');
  const buttons = document.querySelectorAll('#cookie-accept, #cookie-reject');
  if (!notice || !buttons.length) return;
  notice.hidden = false;
  buttons.forEach((button) => button.addEventListener('click', () => { notice.hidden = true; }));
}

function initProject() {
  initMenu();
  initTabs();
  initAccordion();
  initSlider();
  initProjectDialog();
  initContactForm();
  initCookieNotice();
  const status = document.querySelector('[data-js-status]');
  if (status) {
    status.textContent = 'все компоненты готовы';
    status.classList.add('status--ready');
  }
}

document.addEventListener('DOMContentLoaded', initProject);
