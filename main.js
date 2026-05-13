import * as THREE from './three.module.js';
import { PointerLockControls } from './PointerLockControls.js';

let camera, scene, renderer, controls;

init();
animate();

function init(){

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);

    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth/window.innerHeight,
        1,
        1000
    );

    renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);

    document.body.appendChild(renderer.domElement);

    controls = new PointerLockControls(camera, document.body);

    const menu = document.getElementById("menu");

    menu.addEventListener("click", () => {
        controls.lock();
    });

    controls.addEventListener("lock", () => {
        menu.style.display = "none";
    });

    controls.addEventListener("unlock", () => {
        menu.style.display = "flex";
    });

    scene.add(controls.getObject());

    // piso
    const floorGeometry = new THREE.PlaneGeometry(2000,2000);

    const floorMaterial = new THREE.MeshBasicMaterial({
        color:0x228B22
    });

    const floor = new THREE.Mesh(
        floorGeometry,
        floorMaterial
    );

    floor.rotation.x = -Math.PI/2;

    scene.add(floor);

    // cubos

    for(let i=0;i<50;i++){

        const cube = new THREE.Mesh(

            new THREE.BoxGeometry(20,20,20),

            new THREE.MeshNormalMaterial()

        );

        cube.position.x = Math.random()*400-200;
        cube.position.y = 10;
        cube.position.z = Math.random()*400-200;

        scene.add(cube);

    }

    // luz

    const light = new THREE.HemisphereLight(
        0xffffff,
        0x444444
    );

    light.position.set(0,200,0);

    scene.add(light);

    window.addEventListener("resize", onResize);

}

function onResize(){

    camera.aspect = window.innerWidth/window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );

}

function animate(){

    requestAnimationFrame(animate);

    renderer.render(scene,camera);

}