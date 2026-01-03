const shapeSelect = document.getElementById("shapeSelect");
const countInput = document.getElementById("countInput");
const generateBtn = document.getElementById("generateBtn");
const resetBtn = document.getElementById("resetBtn");
const container = document.getElementById("shapeContainer");

let globalCount = 1; 

generateBtn.addEventListener("click", () => {
  const shapeType = shapeSelect.value;
  const count = Number(countInput.value);
  const color = colorInput.value;

  if (!shapeType) {
    alert("Select a shape");
    return;
  }

  if (!count || count < 1) {
    alert("Enter valid count");
    return;
  }

  for (let i = 0; i < count; i++) {
    const colorInput = document.getElementById("colorInput");
    const shape = document.createElement("div");
    shape.classList.add("shape", shapeType);
    shape.style.backgroundColor = color;
 shape.textContent = globalCount;
    globalCount++;
    container.appendChild(shape);
  }
});

resetBtn.addEventListener("click", () => {
  container.innerHTML = "";
  shapeSelect.value = "";
  countInput.value = "";
  globalCount = 1;
});
