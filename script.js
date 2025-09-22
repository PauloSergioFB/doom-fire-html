const firePixelsArray = [];
const fireWidth = 40;
const fireHeight = 40;
let debug = false;

function start() {
  createFireDataStructure();
  createFireSource();
  renderFire();

  setInterval(calculateFirePropagation, 50);
}

function createFireDataStructure() {
  const totalPixels = fireWidth * fireHeight;

  for (let i = 0; i < totalPixels; i++) {
    firePixelsArray[i] = 0;
  }
}

function calculateFirePropagation() {
  for (let col = 0; col < fireWidth; col++) {
    for (let row = 0; row < fireHeight; row++) {
      const pixelIndex = col + fireWidth * row;

      updateFireIntensityPerPixel(pixelIndex);
    }
  }

  renderFire();
}

function updateFireIntensityPerPixel(currentPixelIndex) {
  const belowPixelIndex = currentPixelIndex + fireWidth;

  if (belowPixelIndex >= fireWidth * fireHeight) {
    return;
  }

  const decay = Math.floor(Math.random() * 3);
  const belowPixelFireIntensity = firePixelsArray[belowPixelIndex];
  const previewNewFireIntensity = belowPixelFireIntensity - decay;
  const newFireIntensity =
    previewNewFireIntensity >= 0 ? previewNewFireIntensity : 0;

  firePixelsArray[currentPixelIndex - decay] = newFireIntensity;
}

function renderFire() {
  let fireTable = "<table>";

  for (let row = 0; row < fireHeight; row++) {
    fireTable += "<tr>";

    for (let col = 0; col < fireWidth; col++) {
      const pixelIndex = col + fireWidth * row;
      const fireIntensity = firePixelsArray[pixelIndex];

      if (debug) {
        fireTable += "<td>";
        fireTable += `<div class="pixel-index">${pixelIndex}</div>`;
        fireTable += fireIntensity;
        fireTable += "</td>";
      } else {
        fireTable += `<td class="pixel" style="background-color: var(--fire-intensity-${fireIntensity})">`;
        fireTable += "</td>";
      }
    }

    fireTable += "</tr>";
  }

  fireTable += "</table>";

  document.getElementById("fire").innerHTML = fireTable;
}

function createFireSource() {
  for (let col = 0; col < fireWidth; col++) {
    const overflowPixelIndex = fireWidth * fireHeight;
    const pixelIndex = overflowPixelIndex - fireWidth + col;

    firePixelsArray[pixelIndex] = 36;
  }
}

start();
