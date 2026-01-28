function UnityProgress(gameInstance, progress) {
  if (!gameInstance.Module)
    return;
  if (!gameInstance.logo) {
    gameInstance.logo = document.createElement("div");
    gameInstance.logo.className = "logo " + gameInstance.Module.splashScreenStyle;
    gameInstance.container.appendChild(gameInstance.logo);
  }
  if (!gameInstance.progress) {    
    gameInstance.progress = document.createElement("div");
    gameInstance.progress.className = "progress " + gameInstance.Module.splashScreenStyle;
    gameInstance.progress.empty = document.createElement("div");
    gameInstance.progress.empty.className = "empty";
    gameInstance.progress.appendChild(gameInstance.progress.empty);
    gameInstance.progress.full = document.createElement("div");
    gameInstance.progress.full.className = "full";
    gameInstance.progress.appendChild(gameInstance.progress.full);
    gameInstance.container.appendChild(gameInstance.progress);
  }
  document.getElementById("logo").style.display = "block";
  gameInstance.progress.full.style.width = (100 * progress) + "%";
  gameInstance.progress.empty.style.width = (100 * (1 - progress)) + "%";
  document.getElementById("loadinginfo") .innerHTML = "Loading: " + Math.round(progress * 100) + "%";
  if (progress == 1){
    gameInstance.logo.style.display = gameInstance.progress.style.display = "none";
    document.getElementById("logo").style.display = "none";
  }
  if(progress == "complete"){
    console.log("complete called");
  }
}
linkfk = CreateLinksInGame;

function FitScreen() {
  /* Credit to bestgames */
  var w = 430;
  var h = 600;
  var availWidth = window.innerWidth;
  var availHeight = window.innerHeight - 40;
  var canvas = document.getElementById("#canvas");
  if (availWidth / availHeight > w / h) {
      height = availHeight;
      width = (height * w / h);
  } else {
      width = availWidth;
      height = width * h / w;
  }
  canvas.width = width;
  canvas.height = height;
  document
      .getElementById("webgl-content")
      .style
      .width = width + "px";
  document
      .getElementById("webgl-content")
      .style
      .height = (height + 40) + "px";
  document
      .getElementById("gameContainer")
      .style
      .width = width + "px";
  document
      .getElementById("gameContainer")
      .style
      .height = height + "px";

  if (width / height > 4 / 3) {
      document
          .getElementById("logo")
          .style
          .height = Math.round(height * 0.6) + "px";
      document
          .getElementById("logo")
          .style
          .width = Math.round(height * 0.6 * 4 / 3) + "px";
  } else {
      document
          .getElementById("logo")
          .style
          .width = Math.round(width * 0.8) + "px";
      document
          .getElementById("logo")
          .style
          .height = Math.round(width * 0.8 * 3 / 4) + "px";
  }
}