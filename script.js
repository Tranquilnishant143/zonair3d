  // document.querySelectorAll(".story-card").forEach(card => {
  //   const video = card.querySelector("video");
  //   const button = card.querySelector(".play-btn");

  //   button.addEventListener("click", () => {
  //     if (video.paused) {
  //       video.play();
  //     } else {
  //       video.pause();
  //     }
  //   });
  // });

let currentIframe = null;
let currentCard = null;

document.querySelectorAll(".story-card").forEach(card => {

  card.addEventListener("click", function(){

    const videoId = this.getAttribute("data-video");

    // ✅ If same card clicked again → STOP video
    if(currentCard === this){
      currentIframe.remove();
      this.querySelector(".video-thumb").style.opacity = "1";
      this.querySelector(".play-btn").style.display = "flex";
      currentIframe = null;
      currentCard = null;
      return;
    }

    // ✅ If another video is playing → stop it first
    if(currentIframe){
      currentIframe.remove();
      currentCard.querySelector(".video-thumb").style.opacity = "1";
      currentCard.querySelector(".play-btn").style.display = "flex";
    }

    // ✅ Create iframe (Play)
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    iframe.frameBorder = "0";
    iframe.allow = "autoplay; encrypted-media";
    iframe.allowFullscreen = true;

    this.appendChild(iframe);

    // Hide thumbnail & button
    this.querySelector(".video-thumb").style.opacity = "0";
    this.querySelector(".play-btn").style.display = "none";

    currentIframe = iframe;
    currentCard = this;

  });

});

const dragItem = document.getElementById("whatsapp-float");

let active = false;
let currentX;
let currentY;
let initialX;
let initialY;
let xOffset = 0;
let yOffset = 0;

dragItem.addEventListener("mousedown", dragStart);
document.addEventListener("mousemove", drag);
document.addEventListener("mouseup", dragEnd);

dragItem.addEventListener("touchstart", dragStart);
document.addEventListener("touchmove", drag);
document.addEventListener("touchend", dragEnd);

function dragStart(e) {
  if (e.type === "touchstart") {
    initialX = e.touches[0].clientX - xOffset;
    initialY = e.touches[0].clientY - yOffset;
  } else {
    initialX = e.clientX - xOffset;
    initialY = e.clientY - yOffset;
  }

  active = true;
}

function drag(e) {
  if (active) {
    e.preventDefault();

    if (e.type === "touchmove") {
      currentX = e.touches[0].clientX - initialX;
      currentY = e.touches[0].clientY - initialY;
    } else {
      currentX = e.clientX - initialX;
      currentY = e.clientY - initialY;
    }

    xOffset = currentX;
    yOffset = currentY;

    setTranslate(currentX, currentY, dragItem);
  }
}

function dragEnd() {
  initialX = currentX;
  initialY = currentY;
  active = false;
}

function setTranslate(xPos, yPos, el) {
  el.style.transform = `translate(${xPos}px, ${yPos}px)`;
}


