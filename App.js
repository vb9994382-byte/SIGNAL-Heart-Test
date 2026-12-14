
const camera = document.getElementById("camera");
const statusText = document.getElementById("status");
const startButton = document.getElementById("startCamera");

startButton.addEventListener("click", async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "user"
      },
      audio: false
    });

    camera.srcObject = stream;
    statusText.textContent = "Camera is working!";
  } catch (error) {
    statusText.textContent = "Camera error: " + error.message;
  }
});
