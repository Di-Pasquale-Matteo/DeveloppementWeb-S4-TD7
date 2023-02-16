---
lang: fr
---

# ![](ressources/logo.jpeg) Prog web client riche - JavaScript

### IUT Montpellier-Sète – Département Informatique

## TD2
#### _Thème : objets, classes_

Commencez par `git clone` le *fork* du TD2 que nous avons fait pour vous. Ce
*fork* doit se trouver dans
https://gitlabinfo.iutmontp.univ-montp2.fr/r4.01-developpementweb/etu/votre_login_IUT/TD2

# INTRODUCTION

TODO blabla bla expliquer le réactif :)

Dans ce TD nous allons écrire notre propre petite bibliothèque réactive. Elle sera donc limitée, mais on va voir qu'en une cinquantaine de lignes de code, il est déjà possible de créer un outil relativement puissant. Cette bibliothèque permet deux choses :
1. déclarer des objets "réactif" et des variables/effets qui dépendent de ces objets et qui devront donc être mis à jour dès que les propriétés de l'objet réactif changent,
2. déclarer directement dans le HTML que le contenu de certaines balises correspond au contenu d'une variable ou au résultat d'une expression (et ça de manière réactive).

Pour cela, notre bibliothèque fournira trois fonctions
1. `reactive(monObjet)` qui prend en argument l'objet `monObjet` et renvoie une version réactive de `monObjet` (qu'il faudra donc utiliser à la place de `monObjet`),
2. `applyAndRegister(maFonction)` qui applique `maFonction` et enregistre toutes les dépendances réactives de `maFonction` pour qu'elle soit réappliquée dès qu'une des dépendances est modifiée,
3. `startReactiveDom()` qui permet de relier les variables JS à certains éléments du DOM.

Pour bien comprendre ce qu'on fait, vous allez commencer par utiliser la version de la bibliothèque que nous allons vous fournir avant d'écrire votre propre version de cette bibliothèque.
Nous vous fournissons une version minifiée de la bibliothèque. C'est-à-dire, qu'elle a été transformée par un outil ([uglify](https://www.npmjs.com/package/uglify-js)) pour en diminuer la taille, mais elle devient alors illisible. L'utilisation d'outil de [minication](https://en.wikipedia.org/wiki/Minification_%28programming%29) est très répandue pour les fichiers `.js` et `.css` puisqu'elle permet de réduire considérablement l'encombrement du réseau, mais nous n'en parlerons pas plus dans le contexte de ce cours.

# Utiliser notre bibliothèque réactive
## EXERCICE 1 - Un premier exemple simple
Nous allons commencer par une utilisation très simple de notre bibliothèque.
Ouvrez la page `exempleSimple.html` qui se trouve dans le dossier `exemplesimple`.
Cette page contient des boutons + et -  qui modifient la longueur, la largeur et la hauteur d'un pavé droit (ou parallélépipède rectangle ou cuboid en anglais) et affiche le volume correspondant.
Elle affiche aussi un petit rectangle jaune dont la hauteur et la largeur sont la hauteur et la largeur du cuboid (avec l'échelle 10px pour 1m).
Vous allez simplifier cette page en utilisant notre bibliothèque réactive.

Prenez d'abord le temps de comprendre comment fonctionne cette page.
Notez que contrairement à ce qu'on faisait en JS "basique", on s'autorise à utiliser l'attribut `onclick` dans le HTML, ce qui est cohérent avec le fait qu'on va ensuite s'autoriser à mettre des variables JS directement dans le HTML.

### Inclure la bibliothèque
La première chose à faire est d'inclure la bibliothèque `reactiveMinified.js`. On va ici simplement l'inclure dans le header de notre fichier HTML avant les inclusions d'autre fichier.js.
On va ensuite rendre notre cuboid réactif en utilisant la fonction `reactive(monObjet)`. Pour cela, il suffit de remplacer la ligne

  ```js
  let cuboid = {length:2, width :3, height: 4};
  ```
  par

  ```js
  let cuboid = reactive({length:2, width :3, height: 4});
  ```
Finalement, on va rajouter à la fin du fichier test.js la ligne

```js
startReactiveDom();
```
Normalement, la page doit continuer de fonctionner comme avant, mais nous sommes maintenant prêts à simplifier notre page.

### Connecter le DOM à notre objet dynamique
Notre bibliothèque ajoute plusieurs nouveaux attributs aux balises HTML.
Le premier de ces attributs est l'attribut `data-textval="monExpression"`qui indique que le `textContent` de cet élément HTML doit être égal au résultat de monExpression et ça de manière réactive.

Par exemple, on pourrait ajouter l'attribut `data-textval="cuboid.length"` à la balise `<span id="cuboidLength">` ce qui indiquerait que le contenu de ce span est toujours égal à la longueur du cuboid.
On peut supprimer la ligne de la fonction addToLength qui permet de mettre à jour ce span puisque c'est fait automatiquement. On peut aussi supprimer l'id du span puisqu'elle est devenue inutile et le contenu initial du span (2).

1. Faites-le, et vérifiez que le site continue de fonctionner.

1. Faites la même chose pour width et height.

Pour le volume, la situation semble plus délicate. On pourrait ajouter une propriété `volume` au cuboid qui se met à jour automatiquement lors de la modification de l'une des autres propriétés et associer le span du DOM à cette propriété.
Nous allons utiliser une solution beaucoup plus simple. Rien ne nous oblige à mettre une variable dans l'attribut `data-textval`: on peut utiliser n'importe quelle expression.
On peut écrire une fonction volume qui renvoie le volume du cuboid et écrire dans le HTML  `data-textval="volume()"`.
Le travail de notre bibliothèque est de détecter que le résultat de cette fonction dépend des trois attributs de l'objet réactif cuboid et qu'il faut donc mettre à jour le contenu en rappelant la fonction dès que l'un des attributs du cuboid change.

1. Faites-le, puis supprimer la fonction `setVolume()` et les appels à cette fonction. On peut aussi supprimer l'id `volume` du HTML ainsi que le contenu initial du span (24) qui sont devenus inutiles. Vérifiez que le site fonctionne toujours correctement.

### Modifier le style dynamiquement
Le style de notre rectangle jaune dépend aussi des propriétés `width` et `height` du cuboid.
Plutôt que de modifier le style à la main dès qu'on change `width` ou `height`, on va utiliser un autre attribut html de notre bibliothèque.
L'attribut `data-style` permet d'associer à une variable du style de manière réactive.
La valeur qu'on doit donner à cette variable est une expression dont le résultat est un objet dont les propriétés sont les propriétés CSS qu'on veut changer.

1. Essayez. Pour cela, commencez par retirer du JS les deux lignes qui changent le style. Ensuite, ajouter en début du fichier JS la définition de variable suivante
`let monStyle = {width:'100px',height:'340px'};` et ajouter l'attribut  `data-style="monStyle"` à la balise du rectangle jaune. Si tout marche bien, le rectangle jaune a maintenant les dimensions indiquées dans la variable `monStyle`, mais il ne change plus quand on modifie `width` et `height`.

1. Remplacez la variable monStyle par une fonction  `dimensionDuRectangle` qui renvoie un style qui dépend de width et height et utilisez le style dans la balise du rectangle jaune. Le site devrait fonctionner normalement à nouveaux.

1. Cette fois, on ne peut pas supprimer l'id du rectangle jaune, car elle est utilisée dans le CSS. Par contre, on peut simplifier le CSS en supprimant les deux lignes qui donnent une dimension initiale au rectangle jaune.

1. Pour simplifier encore plus le code, on pourrait supprimer les trois fonctions `addTo...` et remplacer les appels à ces fonctions dans le HTML par des lignes de la forme `onclick="rectangle.length--"`. Testez que changer les `onclick` fonctionne, puis revenez à la version avec les fonctions. En effet, avoir du JavaScript plus compliqué qu'un appel de fonction dans le HTML n'est pas une bonne pratique.

On aurait pu définir nos différentes fonctions comme étant des méthodes de cuboid. Par exemple, dans le JS

```js
cuboid.volume = function(){
  return this.length * this.width * this.height;
}
```
et dans le HTML

```html
	<h1>Volume: <span data-textval="cuboid.volume()"></span>m³</h1>
```
On aurait aussi pu l'ajouter directement à la création de l'objet de cette manière
```js
let cuboid = reactive({
  length:2,
  width :3,
  height: 4,
  volume:function(){
	return this.length * this.width * this.height;
  }
});
```
On va donc pouvoir utiliser des classes, cependant nous allons voir dès le prochain exercice, que l'objet réactif doit respecter certaines contraintes. En particulier, tous ses attributs doivent être immuables (si ce mot est mystérieux pour l'instant, pas d'inquiétude, nous reviendrons dessus au bon moment).

## EXERCICE 2 - Réalisation d'un morpion
Le morpion (tic-tac-toe en anglais) et la TODO liste sont les deux exemples les plus souvent utilisés pour illustrer le fonctionnement des différentes bibliothèques réactives.
À cause de sa simplicité, notre bibliothèque se prête mal à la réalisation d'une TODO liste… nous allons donc réaliser un morpion.

Dans le dossier `morpion`, vous trouverez `tictac-toe.html`.
Vous pouvez ouvrir la page dans votre navigateur, pour l'instant le jeu s'affiche, mais rien ne fonctionne.
Nous vous fournissons un fichier CSS qu'il n'y aura pas besoin de modifier (mais vous êtes libre de l'améliorer).
Dans un premier temps, nous n'aurons pas besoin de modifier le HTML, mais seulement le JS.


1.  Prenez le temps de comprendre l'organisation du fichier HTML et du fichier JS.
Notre objet `game` est réactif et contient quatre propriétés :
  	* `board` : un tableau qui contient l'état des 9 cases du plateau :
      	- "" si la case est vide,
      	- "X" si X a joué dans cette case,
      	- "O" si O a joué dans cette case.
  	* `nextPlayer` : le nom du joueur qui doit jouer "O" ou "X". O commence.
  	* `winner` : l'identité du gagnant (undefined s'il n'y a pas encore de gagnant.
  	* `roundNumber`: le numéro du prochain coup à jouer.
    
	La fonction `isWinner(P)` vérifie si le joueur P (P="O" ou P="X") a gagné la partie.
 
1. La fonction `play(i)` doit faire jouer le prochain joueur en case i, s'il est autorisé à le faire.
	Commençons par écrire une version qui ne fait pas de vérification et qui met uniquement le plateau à jour.
	On voudrait simplement écrire
    
	```js
  	function play(i){
    	game.board[i] = game.nextPlayer;
  	}
  	```
	Essayez de cliquer sur plusieurs cases du plateau. Que constatez-vous ?
	Affichez game.board dans le terminal du navigateur pour essayer de comprendre le problème. Le réactif ne fonctionne plus...
    
    
1.  En fait, pour fonctionner correctement, notre bibliothèque a besoin que le contenu des propriétés des objets réactifs soit "immuable".
	C'est-à-dire que je peux écrire quelque chose de la forme `monObjetReactif.maPropriété = nouvelleValeur`, mais pas
	`monObjetReactif.maPropriété.maSousPropriété = nouvelleValeur`.
	Sans rentrer dans les détails pour l'instant, la raison est que notre bibliothèque peut détecter qu'un setter de `monObjetReactif` est utilisé, mais la deuxième expression utilise le getter de `monObjetReactif` puis le setter de `maPropriété`.
	Certaines bibliothèques réactives contournent ce problème en faisant le choix de détecter l'utilisation de getter de manière récursive. D'autres, comme la nôtre (ou React), font le choix de rendre immuables les propriétés des objets réactifs. Cette solution peut couter cher en performance si elle nous force à créer de nouveaux gros objets dès qu'on veut modifier une propriété, mais elle permet d'économiser beaucoup de performance pour le calcul des dépendances.
	Malheureusement, il n'y a pas de manière simple de vérifier que l'utilisateur respecte l'immuabilité des propriétés en JS natif, il va donc falloir le garder à l’esprit.

	Maintenant, que le problème est identifié, on sait qu'il va falloir écrire une ligne qui ressemble à `game.board = laNouvelleValeure`. On va donc faire une copie du tableau, modifier cette copie, puis remplacer game.board par cette copie. Attention, on ne peut pas se contenter d'écrire `let newBoard = game.board;` pour faire la copie, car si l'on fait cela `newBoard` ne contient pas une copie de `game.board`, mais contient exactement le même tableau. Il y a de nombreuses syntaxes pour faire une copie d'un tableau en JS, on peut utiliser par exemple le spread operator ` let newBoard = [...game.board];` (avant ES6, on utilisait slice:  `let newBoard = game.board.slice();`). On peut finalement compléter, notre fonction `play`:
    
	```js
  	function play(i){
    	let newBoard = [...game.board];
    	newBoard[i] = game.nextPlayer;
    	game.board = newBoard;
  	}
	```
	Normalement, on peut maintenant mettre des "O" partout dans le plateau.

1. Ajoutez ce qu'il faut à la fin de la fonction `play` pour que game.nextPlayer alterne de valeur entre "O" et "X". Vérifiez que tout fonctionne.

1. Ajoutez ce qu'il faut au début de la fonction `play` pour que s'il y a déjà une valeur autre que "" dans la case i la fonction return avant de modifier le jeu. Ajouter aussi une ligne qui incrément le numéro de round de 1. Vérifiez que tout fonctionne.

1. On va désormais gérer la détection du gagnant. Écrivez la fonction setWinner() qui utilise isWinner(P) et qui donne à game winner la valeur
  	- "O" si "O" a gagné,
  	- "X" si "X" a gagné,
  	-  undefined sinon.
	Appelez cette fonction à la fin de play et modifier le test du début de play pour interdire de jouer quand un des joueurs a gagné. Vérifiez que tout fonctionne.

1. Plutôt que de devoir appeler setWinner() quand on modifie le plateau, on aimerait bien que cela soit automatique (c'est ce qu'on appelle une `propriété calculé`). Pour cela, on va utiliser la dernière fonction de notre bibliothèque que nous n'avons pas encore utilisée explicitement. La fonction `applyAndRegister(maFonction)` permet d'appliquer `maFonction` et de s'assurer qu'elle serra réappliquée dès qu'une des propriétés d'un objet réactif utilisée par cette fonction est modifiée. On peut donc supprimer l'appel à `setWinner()` dans `play(i)` et ajouter la ligne
`applyAndRegister(setWinner);` juste avant l'appel à `startReactiveDom()`. Vérifiez que tout fonctionne.

1. On peut maintenant écrire la fonction restart. Il suffit de redonner à chacune des propriétés de game la valeur qu'ils doivent avoir en début de partie (sauf winner, puisqu'elle est calculé automatiquement à partir des autres valeurs). L'utilisation de la fonction [Object.assign](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Object/assign) rend cette tâche encore plus simple et élégante. Vérifiez que tout fonctionne.

Ça y est, notre morpion fonctionne.

### Voyage dans le temps
Pour illustrer les avantages du réactif (et de l'immuabilité), nous allons aller un peu plus loin en mettant en place un système de retour en arrière qui permet à tout moment de retourner à un round du passé.
On va donc afficher des boutons pour les rounds précédents qui permettent de retourner au round en question.

![](ressources/wayBack.png)

1. On va commencer par ajouter les boutons. Pour cela, ajoutez le code suivant dans le HTML à la fin du aside.

	```html
    	<p>Revenir en arrière au round:
      	<span data-htmlval="backRoundButtons()"></span>
    	</p>
	```
	Remarquez que cette fois, nous utilisons `htmlval` au lieu de `testval`, la différence est que le résultat de l'expression va être mis dans le `innerHTML` au lieu du `textContent` ce qui nous permet de mettre du HTML qui serra interprété. Regardez ce qu'il se passe avec cette version de la fonction
	```html
	function backRoundButtons(){
  	let i = 4;
  	return `<button onclick="round(${i})">${i+1}</button>`;
	}
	```
	Modifiez la fonction `backRoundButtons()` pour qu'elle affiche un bouton par round avant le round actuel (comme dans l'image).

1. On va maintenant devoir mettre en place le retour en arrière. Pour cela, on va simplement sauvegarder en mémoire l'état du jeu après chaque coup et restaurer l'état en question lors du clique sur un de ces boutons.
Puisque les attributs de game sont immuables, on sait qu'on peut les stocker directement et il suffira de les recopier dans l'autre sens pour revenir en arrière. Ajoutez en haut du fichier JS le tableau
`let previousState = [{},{},{},{},{},{},{},{},{}];` dont la n-ème case stocke l'état du plateau après le n-ème coup.
Dans la fonction play, ajouter ce qu'il faut pour que les attributs de game soit copié dans la case `previousState[game.roundNumber]` avant de modifier roundNumber. Plutôt que de copier les attributs un par un à la main, on peut utiliser [Object.assign](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Object/assign) à nouveau.

1. Il faut maintenant écrire la fonction round(i) pour qu'elle remette game dans le bon état. N'oubliez pas de vérifier que i n'est pas plus grand que le numéro de round actuel (on interdit de "sauter dans le futur"). Vérifiez que tout fonctionne.

1. Appréciez l'instant.

On pourrait facilement améliorer notre morpion en enrichissant un peu notre CSS et en utiliser des couleurs pour X et O (en utilisant `data-style`).

# Écrire notre bibliothèque réactive

Nous allons maintenant travailler dans le dossier reactiveLib qui contient une correction du premier exercice, mais avec une version quasiment vide de la bibliothèque réactive.
L'objectif est de compléter ce fichier reactif.js pour que l'exemple fonctionne correctement.
Vous allez principalement modifier ce fichier, mais prenez le temps d'expérimentez dans la console pour bien comprendre ce que vous allez faire.


Notre bibliothèque contient trois fonctions principales :

   - `reactive(myObject)` qui prend un object en argument et le rend réactif,
   - `applyAndRegister(effect)` qui applique la fonction effet et détecte toutes ses dépendances réactives pour que cet effet soit appliqué à nouveau dès qu'une des dépendances change,
   - `startReactiveDom()` qui parcourt le DOM pour relier les éléments qui contiennent un `data-textval`, `data-htmlval` ou `data-style` et les relier à leur valeur.

Nous allons commencer par compléter la plus simple de ces fonctions `startReactiveDom()`.

## La fonction startReactiveDom
Avant de coder quoi que ce soit prenons le temps de s'interroger sur l'attribut `data-textval`.
Comment se fait-il que je puisse inventer mon propre nom d'attribut en HTML ?
Ce sont des [attributs de données](https://developer.mozilla.org/fr/docs/Learn/HTML/Howto/Use_data_attributes).
On peut ajouter des attributs de la forme `data-xxx` à n'importe quelle balise HTML.
La valeur de l'attribut `data-truc` est accessible en JavaScript en écrivant `monElement.dataset.truc`.

1. Dans votre terminal, essayer d'afficher le contenu de l'attribut `data-style` du rectangle jaune.

1. Listez tous les éléments du DOM qui ont un attribut `data-textval` et remplissez leur `textContent` avec le résultat de l'exécution du contenu de `textval`.
	Quelques petites choses utiles :
  	- En utilisant le sélecteur `[monattribut]` qui sélectionne toutes les balises qui ont l'attribut `monattribut` et querySelectorAll il est assez simple de récupérer la liste des éléments à modifier.
  	- la fonction JavaScript `eval(s)` prend en paramètre une chaine de caractère et l'exécute comme si c'était du code javascript. Vous pouvez tester dans votre console :
 	 
      	```js
        	let a;
        	eval ("a=42");
        	console.log(a);
      	```
     	 
	Verifiez que votre solution fonctionne, l'affichage de la page devrait maintenant être le suivant.
    
	![](ressources/startDOM1.png)

1. Normalement, votre code permet d'initialiser le textContent des différents `data-textval`.
	Nous aimerions bien faire plus que l'intialisation, mais que cette instruction soit réplliqué dès qu'une des dépendance réactive est modifiée.
	Pour celà on va utiliser `applyAndRegister`, ce qui devrait donner le code suivant.
    
	```js
  	for (let rel of document.querySelectorAll("[data-textval]")){
    	applyAndRegister(()=>{rel.textContent = eval(rel.dataset.textval)});
  	}
	```
	Faites de même pour les `data-htmlval`, mais en remplaçant textcontent par `innerHTML`. Le site devrait fonctionner comme avant puisque nous n'avons pas commencé à mettre en place le réactif.
   
## L'objet proxy et la première version du réactif
Pour notre première version du réactif, nous n'allons pas stocker précisément les dépendances.
À la place, nous allons stocker tous les effets enregistrés par `applyAndRegister` dans une variable, puis dès qu'un object réactif sera modifé nous mettrons tous les effets à jours.
La difficulté principale est donc de detecter qu'un objet reactif est modifié. C'est là qu'intervient l'objet [proxy](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Proxy).

Le mdn nous dit: "Un objet Proxy permet de créer un intermédiaire pour un autre objet et qui peut intercepter et redéfinir certaines opérations fondamentales pour lui."
Par exemple, il permet de redéfinir le comportement des getter, des setter, du constructeur...
La création d'un proxy prend deux paramètre la cible (l'objet dont on modifie le comportement), et le gestionnaire qui redéfini le comportement de différentes opérations.
Considérons l'exemple suivant.

  ```js
	const handler ={
  	set(target, key, value){
    	console.log("la propriété "+key+ " prend la valeur "+ value + " et son ancienne valeur était "+target[key]);
  	},
	};
	let monObjet = new Proxy ({a:4, b:7}, handler);
  ```
 
Quand on redéfini le comportement du setter: target est l'objet dont on change une propriété, key est la clef de la propriété de cet objet qui est en train d'être modifié et value est la nouvelle valeur.
Entrez l'exemple dans la console du navigateur. Vérifiez qu'on peut lire monObjet.a et monObjet.b. Essayez de changer la valeur de monObjet.a.
Que se passe-t-il? La valeur de monObjet.a n'a pas changé, puisque le setter ne change pas la valeur.
Modifions l'exemple précédent pour que le setter fasse son travail.

  ```js
	const handler ={
  	set(target, key, value){
    	console.log("la propriété "+key+ " prend la valeur "+ value + " et son ancienne valeur était "+target[key]);
    	target[key]=value;
  	},
	};
	let monObjet = new Proxy ({a:4, b:7}, handler);
  ```

Vérifiez que l'on peut maintenant changer la valeur de `monObjet.a` et `monObjet.b`.
Notez que vous n'avez pas besoin d'appeler un setter explicitement car l'instruction `monObjet.a=32;` appelle implicitement un setter de `monObjet`.
Pour des raisons techniques, une meilleur version du code précédent est la suivante (utiliser receiver et Reflect.set permet un meilleur comportement dans un certains nombres de cas):

  ```js
	const handler ={
  	set(target, key, value, receiver){
    	console.log("la propriété "+key+ " prend la valeur "+ value + " et son ancienne valeur était "+target[key]);
    	const result = Reflect.set(target, key, value, receiver);// similaire à const result = (target[key]=value);
    	return result;  
  	},
	};
	let monObjet = new Proxy ({a:4, b:7}, handler);
  ```

1.  Nous allons stocker l'ensemble des effets enregistrés dans un ensemble (un [set](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Set)).
	On crée un set vide avec l'instruction `const monSet = new Set();`, on ajoute un élément avec l'instruction `monSet.add(monel)` et on peut parcourir le contenu d'un set avec la boucle `for (let item of monSet){...}`.
	Déclarez une variable `registeredEffects` qui contient un set vide en haut du fichier et modifiez la fonction applyAndRegister pour qu'elle ajoute la fonction `effect` à  `registeredEffects`.
    
1.  Écrivez une fonction `trigger()` qui exécute toutes les fonctions enregistrées dans `registeredEffects` (on pourra utiliser la boucle for of).
	Pour tester, appuyez sur plusieurs boutons de votre page, puis exécutez `trigger()` dans la console.
	Si tout fonctionne, l'appel à trigger devrait mettre la page à jour.
    
1.  Il faut maintenant que trigger soit déclenché automatiquement dès qu'une propriété d'un objet réactif change.
	C'est là que proxy intervient. Modifiez la fonction reactive pour qu'elle renvoie un proxy de `passiveObjet`
	dont le setter du handler appel trigger. Attention, à bien faire l'appel à trigger après la mise à jour de la valeur (sinon, on va mettre à jour la page avant de changer la valeur).
    
Ça y est notre site fonctionne ! Profitez du moment... mais pas trop longtemps, car nous allons voir qu'il y a encore un problème.

## Detecter les dépendances
Avec la version actuelle de notre bibliothèque, dès qu'une propriété d'un objet réactif change, on réapplique tous les effets enregistrés.
À la place, on voudrait mettre à jour uniquement les effets qui dépendent de la propriété modifiée.
La raison la plus évidente est l'optimisation de performance (imaginez un site avec de nombreux objets réactifs et de nombreux effets enregistrés).
Il y a une seconde raison plus subtile. Pour s'en rendre compte, remplaçons dans cuboid.js les lignes

  ```js
  let volume=24;
  applyAndRegister(()=>{volume = cuboid.length * cuboid.width * cuboid.height});
  ```
par

  ```js
  applyAndRegister(()=>{cuboid.volume = cuboid.length * cuboid.width * cuboid.height});
  ```
et modifiez le HTML en conséquence.
Que se passe-t-il quand on ouvre le site ? Pourquoi ?

Quand une propriété de `cuboid` est modifiée, `cuboid.volume` est mis à jour, mais `cuboid.volume` est une propriété de `cuboid`...
Nous allons donc devoir détecter les dépendances correctement.

1.	Commentez la ligne de cuboid.js qui pose un problème pour le moment (le volume ne s'affiche plus, mais le reste fonctionne à nouveau). Vous pouvez la décommenter à la fin de chaque question pour comprendre ce qu'il se passe, mais recommentez la ensuite.

1.   Créez la fonction suivante
	```js
  	function registerEffect(effect, target, key){
    	console.log("on enregistre un effet sur la clef " +key);
    	registeredEffects.add(effect);
  	}
	```
	et remplacer la ligne correspondante de la fonction `applyAndRegister` par un appel à `registerEffect(effect, null, null)`.
    
Notre objectif va maintenant être de :

  -  Faire un appel à `registerEffect(effect, target, key)` pour chaque `target` et chaque `key` tel que `target[key]` est utilisé dans effect.
  -  Modifier `registerEffect` pour qu'elle enregistre ces informations.
  -  Modifier `trigger` pour qu'elle n'appelle que les effect qui dépendent du `target[key]` qui vient d'être modifié.
 
Cette partie est particulièrement délicate et astucieuse, prenez donc bien le temps de bien faire les consignes une par une au fur-et-à-mesure.

1.  Commençons par ajouter la variable `let registeringEffect = null;` tout en haut du fichier.
	Cette variable va contenir l'effet qu'on est en train d'enregistrer ou null si l'on n'est pas en train d'enregistrer un effet.
	On va donc modifier `applyAndRegister`:
    
	```js
  	function applyAndRegister(effect){
    	registeringEffect = effect;
    	effect();
    	registeringEffect = null;
  	}
	```
	On va maintenant modifier la fonction reactive en ajoutant une fonction get au handler qui devient
    
	```js
  	const handler ={
    	get(target, key, receiver){
      	if(registeringEffect !== null)
        	registerEffect(registeringEffect, target, key);
      	return Reflect.get(target, key, receiver);  
    	},
    	set(target, key, value, receiver){
      	const result = Reflect.set(target, key, value, receiver);
      	trigger();
      	return result;  
    	},
  	};
	```
	
	Profitez en pour constater le fonctionnement du getter de proxy. Ouvrez votre page et  et vérifiez que tout fonctionne.
	Prenez le temps de comprendre ce qu'il se passe notamment en regardant le résultat dans la console.
	Remarquez que pendant l'enregistement d'un effet la fonction `applyAndRegister` lance l'effet.
	Dans le getter de l'objet réactif, si jamais un effet est en cours d'enregistrement on enregistre que cette effet dépent de l'attribut qui est en train d'être consulté. Vérifiez que tout fonctionne comme avant.

1.  On peut simplifier légèrement le code.
	La fonction `registerEffect` a aussi accès à la variable `registeringEffect`. On peut donc retirer son argument effect et utiliser directement `registeringEffect`. Vérifiez que tout fonctionne comme avant.
    
Il faut maintenant decider comment on va stocker les dépendances. On a besoin de garder pour chaque attribut, de chaque objet reactif un set des effets dépendant de cet attribut. On va donc utiliser une map de map de set. En javascript, on ajoute un élément dans une map avec `maMap.set(key, value)` et on lit une valeur avec `maMap.get(key)`.

1.  Commencez par définir en haut du fichier `let objetDependencies = new Map();`. On veut créer une map pour chaque objet réactif. On va donc le faire dans la fonction `reactive`:

	```js
  	function reactive(passiveObject){
    	objetDependencies.set(passiveObject, new Map());
    	...
  	}
	```
	Réécrivez `registerEffect` pour qu'elle ajoute `registeringEffect` au set `objetDependencies.get(target).get(key)`.
	Attention, il faut d'abord vérifier si `objetDependencies.get(target).get(key)` est bien définie (sinon il est `undefined` et il faut l'initialiser avec l'instruction `objetDependencies.get(target).set(key, new Set());`).

1.  Modifiez ensuite `trigger`, pour qu'elle prenne deux arguments `trigger(target, key)` et qu'elle applique tous les effets enregistrés dans le set `objetDependencies.get(target).get(key)`. Attention, à vérifier que le set est définie (si il est `undefined` c'est qu'il est vide donc il n'y a rien à faire, on peut donc simplement `return;` dans ce cas). Il faut ensuite modifier l'appel à `trigger` dans `reactive` pour lui fournir target et key. On peut finalement retirer la variable `registeredEffects` qui ne sert plus à rien. Vérifiez que tout fonctionne.
  Décommentez la ligne qui définie un effet volume dans le fichier `cuboid.js` et vérifiez que tout fonctionne.
 
<!--1. Remplacer la ligne `let objetDependencies = new Map();` par `let objetDependencies = new WeakMap();`. Tout devrait continuer de fonctionner. Les WeakMap sont presque comme des maps, sauf qu'elles sont ignorées par le garbage collector. C'est à dire que si un objet n'existe que dans des weakMap, la mémoire est libérée, c'est donc légèrement plus éfficace en l'occurence.-->

## Implémenter data-style
Débrouillez-vous.
Vous pouvez commencer par vous rappeler à quoi ressemble element.style pour un élément du DOM et comment fonctionne data-style.
Ensuite, en vous inspirant de data-textval, vous pourrez utiliser `Object.assign` et `eval` de manière astucieuse pour faire fonctionner data-style.

Vous pouvez aussi définir vos propres data-truc qui pourrait permettre de rendre d'autre argument dynamique. Pourquoi pas un data-srcval qui permet de changer le lien d'une image ? Soyez créatif.


## Conclusion
Voilà, nous avons écrit notre petite bibliothèque réactive.
Elle est très simple, mais permet déjà un certain nombre de possibilités.
Surtout, utiliser et écrire cette librairie vous donne une petite idée de ce qu'il y a derrière le réactif et vous permettra d'en faire une meilleure utilisation le jour où vous utiliserez un vrai framework JS réactif.




