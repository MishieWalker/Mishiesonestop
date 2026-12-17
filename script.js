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

const artworkInput = document.querySelector('input[name="artwork"]');
const fileName = document.querySelector('#file-name');
if (artworkInput && fileName) {
  artworkInput.addEventListener('change', () => {
    fileName.textContent = artworkInput.files.length
      ? artworkInput.files[0].name
      : 'Choose a file, or leave this blank for now.';
  });
}

const quoteForm = document.querySelector('#quote-form');
if (quoteForm) {
  quoteForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const note = document.querySelector('#form-note');
    note.textContent = 'Thank you! This website preview does not send form data yet. Online quote delivery and file uploads will be connected in the PHP version.';
    note.setAttribute('role', 'status');
  });
}
