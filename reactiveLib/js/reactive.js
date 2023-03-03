let objectByName = new Map();

function applyAndRegister(effect){
  effect();
}

function reactive(passiveObject, name){
  objectByName.set(name, passiveObject);
  return passiveObject;
}

function startReactiveDom(){
  for (let rel of document.querySelectorAll("[data-onclick]")){
    const [obj, fun, arg] = rel.dataset.onclick.split(/[.()]+/);
    rel.addEventListener('click', (event) => {
      objectByName.get(obj)[fun](arg);
    })
  }
}
