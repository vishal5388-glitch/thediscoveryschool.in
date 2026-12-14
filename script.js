document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const form = document.getElementById('enquiry-form');
  const statusEl = document.getElementById('enquiry-status');

  if (form && statusEl) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const parentName = form.parentName.value.trim();
      const studentGrade = form.studentGrade.value;
      const campusBranch = form.campusBranch.value;
      statusEl.textContent = `Thank you, ${parentName}. Your admission enquiry for ${studentGrade} (${campusBranch}) has been recorded. Please visit the campus office during working hours (8:30 AM – 2:00 PM) to complete registration.`;
      statusEl.classList.add('visible');
      form.reset();
    });
  }
});
