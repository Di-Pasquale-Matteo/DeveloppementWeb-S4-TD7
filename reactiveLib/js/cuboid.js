const yellowRectangle = document.getElementById("yellowRectangle");
let cuboid = reactive({length:2, width :3, height: 4});

function dimensionDuRectangle() {
  return {width:10*cuboid.width+'px', height:10*cuboid.height+'px'};
}

function addToLength(i){
  cuboid.length+=i;
}

function addToWidth(i){
  cuboid.width+=i;
}

function addToHeight(i){
  cuboid.height+=i;
}

let volume=24;
applyAndRegister(()=>{volume = cuboid.length * cuboid.width * cuboid.height});

startReactiveDom();
