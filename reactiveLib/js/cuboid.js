import {applyAndRegister, reactive, startReactiveDom} from "./reactiveMinified.js";

let cuboid = reactive({
  length: 2, 
  width : 3,
  height: 4,  
  getVolume: function (){ 
    return this.length * this.width * this.height;
  },
  incrLength: function (){
    console.log("la longueur augmente.");
    this.length++;
  },
  decrLength: function (){
    console.log("la longueur diminue.");
    this.length--;
  },
  incrWidth: function (){
    this.width++;
  },
  decrWidth: function (){
    this.width--;
  },
  incrHeight: function (){
    this.height++;
  },
  decrHeight: function (){
    this.height--;
  },
  dimensionDuRectangle: function() {
    return {width: this.width *10+'px', height:this.height*10+'px'};
  }
}, "cuboid")
  
// applyAndRegister(()=>{cuboid.volume = cuboid.length * cuboid.width * cuboid.height});

startReactiveDom();
