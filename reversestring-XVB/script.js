const textInput = document.getElementById('text-input');
const reverseButton = document.getElementById('reverse-button');
const resultMessage = document.getElementById('result-message');

function reverseString(text) {
  return text.split('').reverse().join('');
}

function showResult() {
  const inputValue = textInput.value.trim();

  if (inputValue === '') {
    resultMessage.textContent = 'Por favor, introduce una cadena de texto.';
    return;
  }

  resultMessage.textContent = reverseString(inputValue);
}

reverseButton.addEventListener('click', showResult);
