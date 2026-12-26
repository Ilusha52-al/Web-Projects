let drums = document.querySelectorAll(".drum");

for (let i = 0; i < drums.length; i++) {
  drums[i].addEventListener("click", function () {
    let sound = this.querySelector("audio");
    sound.currentTime = 0;
    sound.play();
  });
}
