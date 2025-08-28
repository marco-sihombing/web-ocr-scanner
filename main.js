const video = document.getElementById("camera");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const output = document.getElementById("output");
const resultBox = document.getElementById("result");
const takePhotoBtn = document.getElementById("takePhotoBtn");
let currentStream = null;

// Upload Foto
function previewAndScan(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    output.src = e.target.result;
    scanImage(e.target.result);
  };
  reader.readAsDataURL(file);
}

// Mulai Kamera
async function startCamera() {
  try {
    currentStream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = currentStream;
    video.style.display = "block";
    takePhotoBtn.style.display = "inline-block";
  } catch (err) {
    alert("Tidak bisa mengakses kamera: " + err);
  }
}

// Matikan Kamera
function stopCamera() {
  if (currentStream) {
    currentStream.getTracks().forEach((track) => track.stop());
    currentStream = null;
  }
  video.style.display = "none";
  takePhotoBtn.style.display = "none";
}

// Ambil Foto & Scan
function takePhoto() {
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL("image/png");
  output.src = dataUrl;
  stopCamera();
  scanImage(dataUrl);
}

// Jalankan OCR
async function scanImage(imageSrc) {
  resultBox.innerHTML = "⏳ Sedang memproses...";
  const {
    data: { text },
  } = await Tesseract.recognize(
    imageSrc,
    "eng+ind", // bahasa English + Indonesia
    { logger: (m) => console.log(m) }
  );
  resultBox.innerHTML = text || "❌ Tidak ada teks terbaca.";
}
