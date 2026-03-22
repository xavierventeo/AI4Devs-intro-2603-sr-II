const textInput = document.getElementById('text-input');
const reverseButton = document.getElementById('reverse-button');
const resultMessage = document.getElementById('result-message');
const minimumLengthToShowButton = 3;

function reverseString(text) {
  return text.split('').reverse().join('');
}

function updateButtonVisibility() {
  const inputLength = textInput.value.trim().length;
  const shouldShowButton = inputLength > minimumLengthToShowButton;

  reverseButton.classList.toggle('hidden', !shouldShowButton);
}

function showResult() {
  const inputValue = textInput.value.trim();

  if (inputValue === '') {
    resultMessage.textContent = 'Por favor, introduce una cadena de texto.';
    return;
  }

  resultMessage.textContent = reverseString(inputValue);
}

textInput.addEventListener('input', updateButtonVisibility);
reverseButton.addEventListener('click', showResult);

updateButtonVisibility();