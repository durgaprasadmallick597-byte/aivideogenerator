function generateVideo() {
  const status = document.getElementById("status");
  const video = document.getElementById("video");
  const consistency = document.getElementById("consistency").checked;

  status.innerText = "Generating AI video...";

  setTimeout(() => {
    if (consistency) {
      status.innerText = "Character locked ✅ (No face changes)";
    } else {
      status.innerText = "Warning: Character may change ⚠️";
    }

    // Demo video
    video.src = "https://www.w3schools.com/html/mov_bbb.mp4";
  }, 2000);
}