const textInput = document.getElementById('textInput');
const myButton  = document.getElementById('myButton');

myButton.addEventListener('click', () => {
  myButton.textContent = textInput.value;
});