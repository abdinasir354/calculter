function clk(val) {
  document.getElementById("screen").value += val;
}

function clrdisp() {
  document.getElementById("screen").value = "";
}

function eql() {
  try {
    let text = document.getElementById("screen").value;
    let result = eval(text);
    document.getElementById("screen").value = result;
  } catch {
    document.getElementById("screen").value = "Error";
  }
}
