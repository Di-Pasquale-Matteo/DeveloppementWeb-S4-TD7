let objectByName = new Map();

function applyAndRegister(effect){
  effect();
}

function reactive(passiveObject, name){
  objectByName.set(name, passiveObject);
  return passiveObject;
}

function startReactiveDom(){
  for (let elementClickable of document.querySelectorAll("[data-onclick]")){
    const [objet, methode, argument] = elementClickable.dataset.onclick.split(/[.()]+/);
    elementClickable.addEventListener('click', (event) => {
      objectByName.get(objet)[methode](argument);
    })
  }
}

