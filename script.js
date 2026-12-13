function upDate(previewPic) {
  const displayBox = document.getElementById("image");
  displayBox.style.backgroundImage = `url('${previewPic.src}')`;
  displayBox.textContent = previewPic.alt;
}

function unDo() {
  const displayBox = document.getElementById("image");
  displayBox.style.backgroundImage = "url('')";
  displayBox.textContent =
    "Pasa el ratón sobre una imagen o enfócala con el teclado para verla aquí.";
}

function setTabFocus() {
  console.log("La página cargó: agregando atributos tabindex a las imágenes.");
  const images = document.querySelectorAll(".gallery img");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}
