const bubnjevi = document.querySelectorAll(".btn");

bubnjevi.forEach((bubanj) => {
  bubanj.addEventListener("click", function () {
    let key = this.textContent;
    makeSound(key);
  });
});

document.addEventListener("keyup", function (event) {
  makeSound(event.key);
});

function makeSound(key) {
  let audio;
  console.log(key);

  switch (key) {
    case "w":
      audio = new Audio("sounds/tom-1.mp3");
      break;

    case "a":
      audio = new Audio("sounds/snare.mp3");
      break;

    case "s":
      audio = new Audio("sounds/kick-bass.mp3");
      break;

    case "d":
      audio = new Audio("sounds/crash.mp3");
      break;

    default:
      console.log("no audio");
      return;
  }
  audio.play();
}
