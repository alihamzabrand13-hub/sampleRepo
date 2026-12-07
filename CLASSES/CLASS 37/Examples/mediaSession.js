if ("mediaSession" in navigator) {
  let info = {
    title: "SKILLS",
    artist: "CAREER",
    album: "SC",
    artwork: [
      { src: "https://dummyimage.com", sizes: "512x512", type: "image/png" },
    ],
  };

  navigator.mediaSession.metadata = new MediaMetadata(info);

  navigator.mediaSession.setActionHandler("play", () => {
    let audio = document.getElementById("audioplayer");
    console.log("play");
    console.log(audio.paused);
    if (audio.paused) {
      audio.play();
    }
  });

  navigator.mediaSession.setActionHandler("pause", () => {
    let audio = document.getElementById("audioplayer");
    console.log("pause");
    console.log(audio.paused);
    if (!audio.paused) {
      audio.pause();
    }
  });
}
