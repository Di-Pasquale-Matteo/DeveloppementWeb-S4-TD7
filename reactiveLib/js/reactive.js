let objectByName = new Map();

let registeredEffects = new Set(); // l'ensemble des effets "réactifs"
let registeringEffect = null;

let objetDependencies = new WeakMap();

function registerEffect(target, key){
    console.log("on enregistre un effet sur la clef " + key);
    registeredEffects.add(registeringEffect);

    if (!objetDependencies.get(target).has(key)) {
        objetDependencies.get(target).set(key, new Set());
    }
    objetDependencies.get(target).get(key).add(registeringEffect);
}


function applyAndRegister(effect) {
    registeringEffect = effect;
    effect();
    registeringEffect = null;
}

function trigger(target, key) {
    if (!objetDependencies.get(target).has(key)) return;
    for (let effect of objetDependencies.get(target).get(key)) {
        effect();
    }
}

function reactive(passiveObject, name) {
    objetDependencies.set(passiveObject, new Map());
    const handler = {
        get(target, key){
            if(registeringEffect !== null)
                registerEffect(target, key);
            return target[key];
        },
        set(target, key, value) {
            target[key] = value;
            trigger(target,key);
            return true;
        }
    }
    let reactiveObject = new Proxy(passiveObject, handler);
    objectByName.set(name, reactiveObject);

    return reactiveObject;

}


function startReactiveDom(subDOM = document) {
    for (let elementClickable of document.querySelectorAll("[data-onclick]")) {
        const [nomObjet, methode, argument] = elementClickable.dataset.onclick.split(/[.()]+/);
        elementClickable.addEventListener('click', (event) => {
            const objet = objectByName.get(nomObjet);
            objet[methode](argument);
        })
    }
    for (let rel of subDOM.querySelectorAll("[data-textfun]")) {
        let [obj, fun, arg] = rel.dataset.textfun.split(/[.()]+/);
        arg = arg.split(',');
        applyAndRegister(() => {
            rel.textContent = objectByName.get(obj)[fun](...arg);
        });
    }
    for (let rel of subDOM.querySelectorAll("[data-textvar]")) {
        const [obj, prop] = rel.dataset.textvar.split('.');
        applyAndRegister(() => {
            rel.textContent = objectByName.get(obj)[prop];
        });
    }
    for (let rel of subDOM.querySelectorAll("[data-stylefun]")) {
        let [obj, fun, arg] = rel.dataset.stylefun.split(/[.()]+/);
        arg = arg.split(',');
        applyAndRegister(() => {
            const size = objectByName.get(obj)[fun](...arg);
            rel.style.width = size.width;
            rel.style.height = size.height;
        });
    }
    for (let rel of subDOM.querySelectorAll("[data-htmlfun]")) {
        let [obj, fun, arg] = rel.dataset.htmlfun.split(/[.()]+/);
        arg = arg.split(',');
        applyAndRegister(() => {
            rel.innerHTML = objectByName.get(obj)[fun](...arg);
            startReactiveDom(rel);
        });
    }
    for (let rel of subDOM.querySelectorAll("[data-srcvar]")) {
        const [obj, prop] = rel.dataset.srcvar.split('.');
        applyAndRegister(() => {
            rel.source = objectByName.get(obj)[prop]
        });
    }
    for (let rel of subDOM.querySelectorAll("[data-classfun]")) {
        let [obj, fun, arg] = rel.dataset.classfun.split(/[.()]+/);
        arg = arg.split(',');
        applyAndRegister(() => {
            rel.className = '';
            const listeClasse = objectByName.get(obj)[fun](arg)
            for(let classe of listeClasse)
                rel.classList.add(classe);
        });
    }
    for (let elementInput of document.querySelectorAll("[data-reactiveInput]")) {
        const [nomObjet, methode, argument] = elementInput.dataset.reactiveInput.split(/[.()]+/);
        elementInput.addEventListener('keydown', (event) => {
            const objet = objectByName.get(nomObjet);
            objet[methode](argument);
        })
    }
}

export {applyAndRegister, reactive, startReactiveDom};
