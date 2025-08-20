let lights = document.querySelectorAll(".light");
let message = document.querySelector(".message");
let texts = ["Ready", "Steady", "Go!"];
let colors = ["red", "yellow", "green"];

let index = 0;
let intervalId;
let paused = false;

function showLight() {
  lights.forEach((light) => {
    light.style.background = "gray";
  });
  
  lights[index].classList.add("on");
  lights[index].style.background = colors[index];
  message.textContent = texts[index];
  message.style.color = colors[index];
}

function startTraffic() {
  intervalId = setInterval(() => {
    if (!paused) {
      showLight(index);
      index = (index + 1) % lights.length;
    }
    else{
        clearInterval(intervalId)
    }
  }, 1000);
}

function stopTraffic() {
  paused = true;
  message.textContent = "Stopped";
}

function resumeTraffic() {
  paused = false;
  startTraffic()
}

showLight(index);
startTraffic();

lights.forEach((light) => {
  light.addEventListener("mouseenter", stopTraffic);
  light.addEventListener("mouseleave", resumeTraffic);
});
