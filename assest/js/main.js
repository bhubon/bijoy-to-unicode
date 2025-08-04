document.getElementById("convert_to_unicode").addEventListener("click", function() {
  const inputText = document.getElementById("inputText").value;
  const outputText = convertBijoyToUnicode(inputText);
  document.getElementById("outputText").value = outputText;
});


document.getElementById("convert_to_bijoy").addEventListener("click", function() {
  const inputText = document.getElementById("outputText").value;
  const outputText = convertBijoyToUnicode(inputText);
  document.getElementById("inputText").value = outputText;
});
