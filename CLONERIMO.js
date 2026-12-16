(function() {
  const baseUrl = "https://raw.githubusercontent.com/ivorydevrimoalt/BONZIWORLDULTRAJAVASCRIPTLIST/refs/heads/main/";
  const images = [
    baseUrl + "download%20(13).png",
    baseUrl + "download%20(14).png",
    baseUrl + "download%20(15).png",
    baseUrl + "download%20(16).png"
  ];
  const warningSoundUrl = baseUrl + "warning.wav";
  const crashSoundUrl = baseUrl + "warningcrash.wav";
  const redirectUrl = "https://ivorydevrimoalt.github.io/ClonerimoClonerimoClonerimoClonerimoClonerimoClonerimoClonerimoClonerimoClonerimoClonerimoClonerimo";

  // 1. Create and center the initial image
  const centerImg = document.createElement("img");
  centerImg.src = images[0];
  Object.assign(centerImg.style, {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    zIndex: "999999",
    pointerEvents: "none"
  });
  document.body.appendChild(centerImg);

  // Play initial warning sound
  const initialAudio = new Audio(warningSoundUrl);
  initialAudio.play().catch(e => console.warn("Audio autoplay blocked:", e));

  // 2. Spawn random images and play warning.wav for 1 second (1000ms)
  const spawnInterval = setInterval(() => {
    const randomImg = document.createElement("img");
    randomImg.src = images[Math.floor(Math.random() * images.length)];
    Object.assign(randomImg.style, {
      position: "fixed",
      left: Math.random() * (window.innerWidth - 100) + "px",
      top: Math.random() * (window.innerHeight - 100) + "px",
      zIndex: "999998",
      pointerEvents: "none"
    });
    document.body.appendChild(randomImg);

    const loopAudio = new Audio(warningSoundUrl);
    loopAudio.play().catch(() => {});
  }, 5); // Spawns every 50ms for 1 second

  setTimeout(() => {
    clearInterval(spawnInterval);
  }, 1000);

  // 3. Count 100 animation frames, then trigger crash sound, grayscale, and redirect
  let frameCount = 0;
  function countFrames() {
    frameCount++;
    if (frameCount < 60) {
      requestAnimationFrame(countFrames);
    } else {
      // Play crash sound at frame 100
      const crashAudio = new Audio(crashSoundUrl);
      crashAudio.play().catch(() => {});

      // Grayscale the entire site after 0.45s (450ms)
      setTimeout(() => {
        document.documentElement.style.transition = "filter 0s ease";
        document.documentElement.style.filter = "grayscale(100%)";

        // Redirect after 6.8s (6800ms)
        setTimeout(() => {
          window.location.href = redirectUrl;
        }, 6800);
      }, 450);
    }
  }

  requestAnimationFrame(countFrames);
})();
