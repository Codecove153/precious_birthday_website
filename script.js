// A Little World of Precious — script.js
document.addEventListener("DOMContentLoaded", () => {
  const openButton = document.getElementById("openSurprise");
  const welcome = document.getElementById("welcome");
  const site = document.getElementById("siteContent");
  const toggle = document.getElementById("musicToggle");
  const label = document.getElementById("musicLabel");
  const audio = document.getElementById("birthdaySong");

  openButton.addEventListener("click", () => {
    welcome.hidden = true;
    welcome.style.display = "none";
    site.classList.remove("hidden");
    site.scrollIntoView({behavior: "smooth", block: "start"});
  });

  toggle.addEventListener("click", async () => {
    if (audio.paused) {
      try {
        await audio.play();
        toggle.classList.add("is-playing");
        toggle.setAttribute("aria-pressed", "true");
        label.textContent = "Pause our song";
      } catch (error) {
        label.textContent = "Add audio/song.mp3";
        console.warn("Could not play the song. Check the audio/song.mp3 file path.", error);
      }
    } else {
      audio.pause();
    }
  });

  audio.addEventListener("pause", () => {
    toggle.classList.remove("is-playing");
    toggle.setAttribute("aria-pressed", "false");
    label.textContent = "Play our song";
  });
  audio.addEventListener("play", () => {
    toggle.classList.add("is-playing");
    toggle.setAttribute("aria-pressed", "true");
    label.textContent = "Pause our song";
  });
});
