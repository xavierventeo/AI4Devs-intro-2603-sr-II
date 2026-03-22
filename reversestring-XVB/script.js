const textInput = document.getElementById('text-input');
const reverseButton = document.getElementById('reverse-button');
const resultMessage = document.getElementById('result-message');
const minimumLengthToShowButton = 3;
const emptyInputMessage = 'Por favor, introduce una cadena de texto.';

function reverseString(text) {
  return text.split('').reverse().join('');
}

function updateButtonVisibility() {
  const inputLength = textInput.value.trim().length;
  const shouldShowButton = inputLength > minimumLengthToShowButton;

  reverseButton.classList.toggle('hidden', !shouldShowButton);
}

function updateResult() {
  const inputValue = textInput.value.trim();

  if (inputValue === '') {
    resultMessage.textContent = emptyInputMessage;
    return;
  }

  resultMessage.textContent = reverseString(inputValue);
}

function handleInputChange() {
  updateButtonVisibility();
  updateResult();
}

textInput.addEventListener('input', handleInputChange);
reverseButton.addEventListener('click', updateResult);

updateButtonVisibility();
updateResult();