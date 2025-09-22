const fireIntensityColors = {
  0: "#070707",
  1: "#1f0707",
  2: "#2f0f07",
  3: "#470f07",
  4: "#571707",
  5: "#671f07",
  6: "#771f07",
  7: "#8f2707",
  8: "#9f2f07",
  9: "#af3f07",
  10: "#bf4707",
  11: "#c74707",
  12: "#df4f07",
  13: "#df5707",
  14: "#df5707",
  15: "#d75f07",
  16: "#d75f07",
  17: "#d7670f",
  18: "#cf6f0f",
  19: "#cf770f",
  20: "#cf7f0f",
  21: "#cf8717",
  22: "#c78717",
  23: "#c78f17",
  24: "#c79f1f",
  25: "#bf9f1f",
  26: "#bf9f1f",
  27: "#bfa727",
  28: "#bfa727",
  29: "#bfaf2f",
  30: "#b7af2f",
  31: "#b7b72f",
  32: "#b7b737",
  33: "#cfcf6f",
  34: "#dfdf9f",
  35: "#efefc7",
  36: "#ffffff",
}
const firePixelsArray = []
const fireWidth = 40
const fireHeight = 40

const FPS = 30
const frameInterval = 1000 / FPS
let lastTime = 0

function start() {
  createFireDataStructure()
  createFireSource()
  renderFire()

  requestAnimationFrame(loop)
}

function loop(timestamp) {
  if (timestamp - lastTime >= frameInterval) {
    calculateFirePropagation()
    lastTime = timestamp
  }

  requestAnimationFrame(loop)
}

function createFireDataStructure() {
  const totalPixels = fireWidth * fireHeight

  for (let i = 0; i < totalPixels; i++) {
    firePixelsArray[i] = 0
  }
}

function calculateFirePropagation() {
  for (let col = 0; col < fireWidth; col++) {
    for (let row = 0; row < fireHeight; row++) {
      const pixelIndex = col + fireWidth * row

      updateFireIntensityPerPixel(pixelIndex)
    }
  }

  renderFire()
}

function updateFireIntensityPerPixel(currentPixelIndex) {
  const belowPixelIndex = currentPixelIndex + fireWidth

  if (belowPixelIndex >= fireWidth * fireHeight) {
    return
  }

  const decay = Math.floor(Math.random() * 3)
  const belowPixelFireIntensity = firePixelsArray[belowPixelIndex]
  const previewNewFireIntensity = belowPixelFireIntensity - decay
  const newFireIntensity =
    previewNewFireIntensity >= 0 ? previewNewFireIntensity : 0

  firePixelsArray[currentPixelIndex - decay] = newFireIntensity
}

function renderFire() {
  let fireCanvas = document.getElementById("fire")
  const ctx = fireCanvas.getContext("2d")

  ctx.clearRect(0, 0, fireCanvas.width, fireCanvas.height)

  for (let row = 0; row < fireHeight; row++) {
    for (let col = 0; col < fireWidth; col++) {
      const pixelIndex = col + fireWidth * row
      const fireIntensity = firePixelsArray[pixelIndex]

      ctx.fillStyle = fireIntensityColors[fireIntensity]
      ctx.fillRect(col * 4, row * 4, 4, 4)
    }
  }
}

function createFireSource() {
  for (let col = 0; col < fireWidth; col++) {
    const overflowPixelIndex = fireWidth * fireHeight
    const pixelIndex = overflowPixelIndex - fireWidth + col

    firePixelsArray[pixelIndex] = 36
  }
}

start()
