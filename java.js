
function press(val) {
  document.getElementById("display").value += val;
  
}
function calculate() {  let result = eval(document.getElementById("display").value);
  document.getElementById("display").value = result;
}

function clearDisplay() {
  document.getElementById("display").value = "";
}                                                     

