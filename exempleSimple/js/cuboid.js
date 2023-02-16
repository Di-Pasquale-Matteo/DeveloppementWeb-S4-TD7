const yellowRectangle = document.getElementById("yellowRectangle");
let cuboid = {length:2, width :3, height: 4};

function setVolume(){ 
  const areaElement = document.getElementById("volume");
  areaElement.textContent = cuboid.length * cuboid.width * cuboid.height;
}

function addToLength(i){
  cuboid.length+=i;
  document.getElementById("cuboidLength").textContent=cuboid.length;
  setVolume();
}

function addToWidth(i){
  cuboid.width+=i;
  document.getElementById("cuboidWidth").textContent=cuboid.width;
  yellowRectangle.style.width=10*cuboid.width+"px"
  setVolume();
}

function addToHeight(i){
  cuboid.height+=i;
  document.getElementById("cuboidHeight").textContent=cuboid.height;
  yellowRectangle.style.height=10*cuboid.height+"px"
  setVolume();
}

