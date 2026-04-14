const container = document.querySelector(".container");
const qrCodeBtn = document.querySelector(".qr-form button");

const qrCodeInput = container.querySelector(".qr-form input");
const qrCodeImg = document.getElementById("qrImage");

const downloadBtn = document.getElementById("downloadBtn");

function generateQrCode() {
  let qrCodeInputValue = qrCodeInput.value;

  if (!qrCodeInputValue.trim()) return;

  qrCodeBtn.innerText = "Gerando código...";

  const url = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrCodeInputValue)}`;

  qrCodeImg.src = url;

  qrCodeImg.addEventListener(
    "load",
    () => {
      container.classList.add("active");
      qrCodeBtn.innerText = "Código criado!";

 
      downloadBtn.style.display = "block";
    },
    { once: true }
  );
}


qrCodeBtn.addEventListener("click", generateQrCode);


qrCodeInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    generateQrCode();
  }
});


qrCodeInput.addEventListener("keyup", () => {
  if (!qrCodeInput.value) {
    container.classList.remove("active");
    qrCodeBtn.innerText = "Gerar QR Code";

    downloadBtn.style.display = "none";
  }
});


downloadBtn.addEventListener("click", async () => {
  if (!qrCodeImg.src) {
    alert("Gere um QR Code primeiro!");
    return;
  }

  try {
    const response = await fetch(qrCodeImg.src);
    const blob = await response.blob();

    const blobUrl = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = `qrcode-${Date.now()}.png`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(blobUrl);
  } catch (error) {
    console.error(error);
    alert("Erro ao baixar imagem 😢");
  }
});