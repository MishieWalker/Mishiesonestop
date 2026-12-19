const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

document.querySelectorAll('input[name="artwork"]').forEach((input) => {
  input.addEventListener('change', () => {
    const label = input.closest('label');
    const fileName = label && label.querySelector('.file-name');
    if (fileName) fileName.textContent = input.files.length ? input.files[0].name : 'Choose a file, or leave this blank for now.';
  });
});

document.querySelectorAll('.quote-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const note = form.querySelector('.form-note');
    if (note) {
      note.textContent = 'Thank you! This website preview does not send form data yet. Online quote delivery and file uploads will be connected in the PHP version.';
      note.setAttribute('role', 'status');
    }
  });
});