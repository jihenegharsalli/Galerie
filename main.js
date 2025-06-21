/* import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js"; */
/* import * as THREE from "../node_modules/three/build/three.module.js";
import { PointerLockControls } from "https://unpkg.com/three@0.160.0/examples/jsm/controls/PointerLockControls.js"; */

//import { PointerLockControls } from 'three/examples/jsm/controls/PointerLockControls.js';
/* import {PointLockControls} from 'three-stdlib'; */
//console.log("this is three", THREE);
/* import * as THREE from 'three'; 
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js'; */



/* import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';
import { PointerLockControls } from 'https://unpkg.com/three@0.160.0/examples/jsm/controls/PointerLockControls.js';
import { GLTFLoader } from 'https://unpkg.com/three@0.160.0/examples/jsm/loaders/GLTFLoader.js'; */







/* import * as THREE from 'https://unpkg.com/three@0.150.1/build/three.module.js';
import { PointerLockControls } from 'https://unpkg.com/three@0.150.1/examples/jsm/controls/PointerLockControls.js';
import { GLTFLoader } from 'https://unpkg.com/three@0.150.1/examples/jsm/loaders/GLTFLoader.js';
import { FBXLoader } from 'https://unpkg.com/three@0.152.2/examples/jsm/loaders/FBXLoader.js'; */






import * as THREE from 'https://unpkg.com/three@0.150.1/build/three.module.js';
import { GLTFLoader } from 'https://unpkg.com/three@0.150.1/examples/jsm/loaders/GLTFLoader.js';
import { FBXLoader } from 'https://unpkg.com/three@0.150.1/examples/jsm/loaders/FBXLoader.js';
import { PointerLockControls } from 'https://unpkg.com/three@0.150.1/examples/jsm/controls/PointerLockControls.js';












const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
scene.add(camera);
camera.position.z=5;


const renderer = new THREE.WebGLRenderer({antialias: false});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0xffffff, 1);
document.body.appendChild(renderer.domElement);

/* const ambientLight = new THREE.AmbientLight(0xffffff, 1);
/* ambientLight.position = camera.position;   *   /////   
scene.add(ambientLight); */
const envLight = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
scene.add(envLight);


/* const sunLight = new THREE.DirectionalLight(0xffffff, 1);
sunLight.position.y = 15;
scene.add(sunLight); */

const sunLight = new THREE.DirectionalLight(0xffffff, 2);
sunLight.position.set(10, 20, 10);
sunLight.castShadow = true;
scene.add(sunLight);



/* const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({color: 'blue'});
const cube = new THREE.Mesh(geometry, material);
//cube.position.y = 0.5;
scene.add(cube); */


/* document.addEventListener("keydown",onkeyDown, false); */

//floor
const textureLoader = new THREE.TextureLoader();
const floorTexture = textureLoader.load('./public/img/wooden.Jpg');
floorTexture.wrapS = THREE.RepeatWrapping;
floorTexture.wrapT = THREE.RepeatWrapping;
floorTexture.repeat.set(20, 20);

const planeGeometry = new THREE.PlaneGeometry(50, 50);
const planeMaterial = new THREE.MeshBasicMaterial({ map: floorTexture, side: THREE.DoubleSide });
const floorPlane = new THREE.Mesh(planeGeometry, planeMaterial);
floorPlane.rotation.x = Math.PI / 2;
floorPlane.rotation.y = -Math.PI;
floorPlane.position.y= -Math.PI;

scene.add(floorPlane);

//wall
const wallGroup = new THREE.Group();
scene.add(wallGroup);


const wallTexture = textureLoader.load('./public/img/rouge.jpg');
wallTexture.wrapS = THREE.RepeatWrapping;
wallTexture.wrapT = THREE.RepeatWrapping;
wallTexture.repeat.set(1, 1);
const wallMaterial = new THREE.MeshBasicMaterial({ map: wallTexture });

//front wall
const frontWall = new THREE.Mesh(new THREE.BoxGeometry(50,20,0.001),new THREE.MeshBasicMaterial({map: wallTexture}));
frontWall.position.z = -20;


//left wall
const leftWall = new THREE.Mesh(new THREE.BoxGeometry(50,20,0.001),new THREE.MeshBasicMaterial({map: wallTexture}));
leftWall.rotation.y =  Math.PI / 2;
leftWall.position.x = -20; 


//right wall
const rightWall = new THREE.Mesh(new THREE.BoxGeometry(50,20,0.001),new THREE.MeshBasicMaterial({map: wallTexture}));
rightWall.rotation.y = Math.PI / 2;
rightWall.position.x = 20;


//back wall
const backWall = new THREE.Mesh(new THREE.BoxGeometry(50,20,0.001),new THREE.MeshBasicMaterial({map: wallTexture}));
backWall.position.z = 20;

wallGroup.add(frontWall,leftWall,rightWall,backWall);



for (let i = 0; i<wallGroup.children.length;i++){
    wallGroup.children[i].BBox = new THREE.Box3();
    wallGroup.children[i].BBox.setFromObject(wallGroup.children[i]);
}



function checkCollision() {
    const playerBoundingBox = new THREE.Box3();
    const cameraWorldPosition = new THREE.Vector3();
    camera.getWorldPosition(cameraWorldPosition);
    playerBoundingBox.setFromCenterAndSize(
        cameraWorldPosition,
        new THREE.Vector3(1, 1, 1)
    );

    for (let i = 0; i<wallGroup.children.length; i++){
        const wall=wallGroup.children[i];
        /* if(playerBoundingBox.intersectsBox(wall.BoundingBox)){ */
        if(playerBoundingBox.intersectsBox(wall.BBox)){

            return true;
        }
    }
    return false;
}

//ceiling
const ceilingTexture = textureLoader.load('./public/img/ceiling.jpg')
const ceilingGeometry = new THREE.PlaneGeometry(50,50);            
const ceilingMaterial = new THREE.MeshBasicMaterial({map: ceilingTexture});
const ceilingPlane = new THREE.Mesh(ceilingGeometry,ceilingMaterial);
ceilingPlane.rotation.x = Math.PI / 2 ;
ceilingPlane.position.y= 10;
scene.add(ceilingPlane);









/* const gltfLoader = new GLTFLoader();
let statue;

gltfLoader.load(
  './public/models/angel_sculpture/angel.gltf',
  (gltf) => {
    statue = gltf.scene;
    statue.position.set(0, 0, 0); // Centre exact
    statue.scale.set(2, 2, 2); // Ajuste l’échelle si elle est trop petite ou grande
    scene.add(statue);

    // Centrer précisément la géométrie
    const box = new THREE.Box3().setFromObject(statue);
    const center = box.getCenter(new THREE.Vector3());
    statue.position.sub(center); // Recentre le modèle sur (0,0,0)
  },
  undefined,
  (error) => {
    console.error('Erreur lors du chargement de la statue :', error);
  }
); */












const loader = new GLTFLoader();

loader.load(
  './public/models/angel.glb', 
  (gltf) => {
    const statue = gltf.scene;


    const box = new THREE.Box3().setFromObject(statue);
    const center = box.getCenter(new THREE.Vector3());
    statue.position.sub(center); 
    statue.position.y= -1;
    statue.rotation.y = Math.PI / 2; 
    statue.scale.set(2, 2, 2); 
    scene.add(statue);

  },
  undefined,
  (error) => {
    console.error('Erreur lors du chargement de la statue:', error);
  }
);








const loader2 = new GLTFLoader();

loader2.load(
  './public/models/gate.glb',
  (gltf) => {
    const gate = gltf.scene;


    const box = new THREE.Box3().setFromObject(gate);
    const center = box.getCenter(new THREE.Vector3());
    gate.position.sub(center);


    gate.position.set(19, -5, 1); 
    gate.rotation.y = -Math.PI / 2;
    gate.scale.set(1, 1, 2);

    scene.add(gate);
  },
  undefined,
  (error) => {
    console.error('Erreur lors du chargement du gate:', error);
  }
);










/* const fbxLoader = new FBXLoader();
let girlMixer;

fbxLoader.load(
  './public/models/animated/girl.fbx',
  (fbx) => {
    fbx.scale.set(0.03, 0.03, 0.03); 
    fbx.position.set(-15, -3, -15);   
    fbx.rotation.y = Math.PI / 2;    

    scene.add(fbx);

    // Handle animation if available
    if (fbx.animations.length > 0) {
      girlMixer = new THREE.AnimationMixer(fbx);
      const action = girlMixer.clipAction(fbx.animations[0]);
      action.play();
    }
  },
  undefined,
  (error) => {
    console.error('Error loading girl.fbx:', error);
  }
); */



const fbxLoader = new FBXLoader();
const mixerList = [];


fbxLoader.load('./public/models/animated/girl.fbx', (girl) => {
    girl.scale.set(0.03, 0.03, 0.03); 
    girl.position.set(-12, -3, -12);    
    girl.rotation.y = -Math.PI/2 ;
    const mixer = new THREE.AnimationMixer(girl);
    if (girl.animations.length > 0) {
        const action = mixer.clipAction(girl.animations[0]);
        action.play();
    }

    mixerList.push(mixer);
    scene.add(girl);
});


fbxLoader.load('./public/models/animated/man.fbx', (man) => {
    man.scale.set(3.5, 3.5, 3.5);  
    man.position.set(-15, -3, -14);       
    const mixer = new THREE.AnimationMixer(man);
    if (man.animations.length > 0) {
        const action = mixer.clipAction(man.animations[0]);
        action.play();
    }

    mixerList.push(mixer);
    scene.add(man);
});





//paintings 
/* function createPainting(imageURL, width, height, position){
    const textureLoader = new THREE.TextureLoader();
    const paintingTexture = textureLoader.load(imageURL);
    const paintingMaterial = new THREE.MeshBasicMaterial({map: paintingTexture});
    const paintingGeometry = new THREE.PlaneGeometry(width, height);
    const painting = new THREE.Mesh(paintingGeometry, paintingMaterial);
    painting.position.set(position.x, position.y, position.z);
    return painting;

} */

function createPainting(imageURL, width, height, position, title, artiste, description){
    const textureLoader = new THREE.TextureLoader();
    const paintingTexture = textureLoader.load(imageURL);
    const paintingMaterial = new THREE.MeshBasicMaterial({map: paintingTexture});
    const paintingGeometry = new THREE.PlaneGeometry(width, height);
    const painting = new THREE.Mesh(paintingGeometry, paintingMaterial);
    painting.position.set(position.x, position.y, position.z);
    

    painting.userData.title = title;
    painting.userData.artiste = artiste;
    painting.userData.description = description;

    return painting;
}




const painting1 = createPainting('./public/artworks/3.jpg', 10, 6, new THREE.Vector3(13, 3, -19.99), ' Le Radeau de la Méduse', 'Théodore Géricault','Tableau emblématique de Géricault représentant des naufragés sur un radeau après le drame de la Méduse, mêlant désespoir et espoir.');
const painting2 = createPainting('./public/artworks/2.jpg', 10, 6,new THREE.Vector3(-13, 3, -19.99), ' La Liberté guidant le peuple', 'Eugène Delacroix','Allégorie de la liberté menée par une femme brandissant le drapeau français lors des révoltes de 1830 à Paris.');
const painting3 = createPainting('./public/artworks/12.jpg', 7, 8,new THREE.Vector3(0, 3, -19.99), 'L Astronome', 'Johannes Vermeer','Portrait d’un savant plongé dans l’étude des astres, illustrant la quête de connaissance au XVIIe siècle.');
const painting4 = createPainting('./public/artworks/15.jpg', 10, 6,new THREE.Vector3(-19.99, 3, -10), 'La Nuit : un port de mer au clair de lune', 'Claude Joseph Vernet','Vue poétique d’un port baigné par la lumière de la lune, mêlant calme nocturne et activité humaine discrète.');
painting4.rotation.y = Math.PI /2;
const painting6 = createPainting('./public/artworks/6.jpg', 10, 6, new THREE.Vector3(-19.99,3 , 10), 'Femmes d Alger dans leur appartement', 'Eugène Delacroix','Scène intime et orientale montrant trois femmes dans un intérieur algérien, mêlant réalisme et fascination exotique.');
painting6.rotation.y = Math.PI /2;
const painting8 = createPainting('./public/artworks/7.jpg', 10, 6, new THREE.Vector3(-13, 3, 19.99), 'La navigation une vers Cythère', 'Jean-Antoine Watteau','Scène élégante et poétique montrant des amoureux quittant ou rejoignant l’île mythique de Cythère, symbole de l’amour.');
painting8.rotation.y = Math.PI;
const painting9 = createPainting('./public/artworks/5.jpg', 10, 6, new THREE.Vector3(13, 3, 19.99), 'Le Sacre de Napoléon', 'Jacques-Louis David','Tableau monumental représentant le couronnement de Napoléon à Notre-Dame de Paris, symbolisant le pouvoir impérial.');
painting9.rotation.y = Math.PI;
const painting5 = createPainting('./public/artworks/1.jpg', 7, 8,new THREE.Vector3(0, 3, 19.99), 'La Joconde', 'Léonard de Vinci','Portrait célèbre d’une femme au sourire énigmatique, symbole de la Renaissance, peint par Léonard de Vinci.');
painting5.rotation.y = Math.PI;
const painting7 = createPainting('./public/artworks/16.jpg', 10, 6, new THREE.Vector3(19.99, 3, -10), 'L Entrée d Alexandre à Babylone', 'Charles Le Brun','Représentation grandiose de l’arrivée triomphale d’Alexandre le Grand à Babylone, glorifiant le conquérant antique.');
painting7.rotation.y = -Math.PI /2;
const painting10 = createPainting('./public/artworks/4.jpg', 10, 6, new THREE.Vector3(19.99, 3, 10), 'Les Noces de Cana', 'Paolo Veronese','Immense scène de banquet illustrant le miracle de Jésus qui change l’eau en vin, chef-d’œuvre de la Renaissance vénitienne.');
painting10.rotation.y = -Math.PI /2;
scene.add(painting1,painting2, painting3, painting4, painting5, painting6, painting7, painting8, painting9, painting10);





const controls = new PointerLockControls(camera, document.body);



function startExperience(){
    controls.lock();
    hideMenu();
}

const playButton = document.getElementById('play_button');
playButton.addEventListener("click", startExperience);

function hideMenu(){
    const menu = document.getElementById('menu');
    menu.style.display ='none';
}

function showMenu(){
    const menu = document.getElementById('menu');
    menu.style.display = 'block';
}

controls.addEventListener('unlock', showMenu);


const keysPressed = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false,
    z: false,
    q: false,
    s: false,
    d: false,
};

document.addEventListener(
    'keydown', 
    (event) => {
        if (event.key in keysPressed){
            keysPressed[event.key] = true;
        }
    },
    false
);

document.addEventListener(
    'keyup',
    (event) => {
        if (event.key in keysPressed){
            keysPressed[event.key] = false;
        }
    },
    false
);


const clock = new THREE.Clock();

function updateMovement(delta){
    const moveSpeed = 5 * delta;
    const previousPosition = camera.position.clone();

    if (keysPressed.ArrowRight || keysPressed.d){
        controls.moveRight(moveSpeed);
    }
    if (keysPressed.ArrowLeft || keysPressed.q){
        controls.moveRight(-moveSpeed);
    }    
    if (keysPressed.ArrowUp || keysPressed.z){
        controls.moveForward(moveSpeed);
    }
    if (keysPressed.ArrowDown || keysPressed.s){
        controls.moveForward(-moveSpeed);
    }


    if (checkCollision()){
        camera.position.copy(previousPosition);
    }

};




/* function onkeyDown(event) {
    let keycode = event.which;

    if (keycode ===39 || keycode === 68){
        /* camera.translateX(0.05); *
        controls.moveRight(0.08);
    }
    else if (keycode === 37 || keycode === 81){
        /* camera.translateX(-0.05); *
        controls.moveRight(-0.08);
    }
    else if (keycode === 38 || keycode === 90){
        /* camera.translateY(0.05); *
        controls.moveForward(0.08);
    }
    else if (keycode == 40 || keycode == 83){
       /*  camera.translateY(-0.05); *
       controls.moveForward(-0.08);
    }

} */


/* let render = function() {
    cube.rotation.x = cube.rotation.x + 0.01;
    cube.rotation.y = cube.rotation.y + 0.01;


    renderer.render(scene, camera);

    requestAnimationFrame(render);
}

render(); */




function checkProximity() {
    const cameraPosition = new THREE.Vector3();
    camera.getWorldPosition(cameraPosition);

    const paintings = [painting1, painting2, painting3, painting4, painting5, painting6, painting7, painting8, painting9, painting10];

    let isNear = false;

    for (const painting of paintings) {
        const distance = cameraPosition.distanceTo(painting.position);
        if (distance < 8) {
            showCard(painting.userData.title ,painting.userData.artiste ,painting.userData.description);
            isNear = true;
            break;
        }
    }

    if (!isNear) {
        hideCard();
    }
}


function showCard(title, artiste,description) {
    const card = document.getElementById('info-card');
    document.getElementById('card-title').innerText = title;
    document.getElementById('card-artiste').innerText = artiste;
    document.getElementById('card-description').innerText = description;
    card.classList.add('show');
}

function hideCard() {
    const card = document.getElementById('info-card');
    card.classList.remove('show');
}



/* let render = function(){
    const delta = clock.getDelta();
    updateMovement(delta);
    renderer.render(scene, camera);
    requestAnimationFrame(render);
}; */













/* let render = function(){
    const delta = clock.getDelta();
    updateMovement(delta);
    checkProximity(); 
    renderer.render(scene, camera);
    requestAnimationFrame(render);
}; */









/* function render() {
  const delta = clock.getDelta();

  updateMovement(delta);  
  checkProximity();       

  if (girlMixer) girlMixer.update(delta); 

  renderer.render(scene, camera);
  requestAnimationFrame(render);
} */




function render() {
    const delta = clock.getDelta();

    // Mettez à jour les animations
    mixerList.forEach(mixer => mixer.update(delta));

    updateMovement(delta);
    checkProximity();
    renderer.render(scene, camera);
    requestAnimationFrame(render);
}  



render();
