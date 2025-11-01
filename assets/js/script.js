document.addEventListener("DOMContentLoaded", function() {
    var overlay = document.getElementById("overlay");
    var video = document.getElementById("video-background");


    var videos = ["./assets/backvideo/backvideo1.mp4", "./assets/backvideo/backvideo2.mp4", "./assets/backvideo/backvideo3.mp4", "./assets/backvideo/backvideo4.mp4"];


    var randomIndex = Math.floor(Math.random() * videos.length);
    video.src = videos[randomIndex];
    video.pause(); 

    video.volume = 0.1;

    function startVideo() {
        overlay.style.display = "none";
        video.style.display = "block";
        video.play();
        video.muted = false; // Allow video sound
    }

    document.addEventListener("click", startVideo);
});
