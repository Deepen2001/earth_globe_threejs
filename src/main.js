import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import getStarfield from './getStarfield.js';
import { getFresnelMat } from './getFresnelMat.js';



const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);


const canvas = document.querySelector('#canvas-one');

const earthGroup = new THREE.Group();
earthGroup.rotation.z = -23.4 * Math.PI / 180;
scene.add(earthGroup);
const loader = new THREE.TextureLoader();
const geometry = new THREE.IcosahedronGeometry( 1, 12 ); 
const material = new THREE.MeshStandardMaterial({ 
  map: loader.load('../public/earthmap1k.jpg'),
 });

const earthMesh = new THREE.Mesh(geometry, material);
earthGroup.add(earthMesh);

const lightMat = new THREE.MeshBasicMaterial({
  map: loader.load('../public/03_earthlights1k.jpg'),
  // transparent: true,
  blending: THREE.AdditiveBlending,
  // opacity: 0.9,
});
const lightMesh = new THREE.Mesh(geometry, lightMat);
earthGroup.add(lightMesh);


const cloudsMat = new THREE.MeshStandardMaterial({
  map: loader.load('../public/01_earthbump1k.jpg'),
  //  transparent: true,
  // opacity: 0.4,
  blending: THREE.AdditiveBlending,
 })
const cloudsMesh = new THREE.Mesh(geometry, cloudsMat);
earthGroup.add(cloudsMesh);


const fresnelMat = getFresnelMat({ rimHex: 0x0088ff, facingHex: 0x000000 });
const fresnelMesh = new THREE.Mesh(geometry, fresnelMat);
earthGroup.add(fresnelMesh);

camera.position.z = 2;


const starfield = getStarfield({ numStars: 1500 });
scene.add(starfield);


// const light = new THREE.HemisphereLight( 0xffffff, 0x080820, 1 );
// scene.add( light );
const sunlLight = new THREE.DirectionalLight( 0xffffff );
sunlLight.position.set( -2, 0.5, 1.50 );
scene.add(sunlLight);



const renderer = new THREE.WebGLRenderer({ canvas, antialias: true  });
renderer.setSize(window.innerWidth, window.innerHeight);



window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
})

const controls = new OrbitControls( camera, renderer.domElement );

controls.enableDamping = true;
controls.dampingFactor = 0.25;
controls.enableZoom = false;

function animate() {
  requestAnimationFrame(animate);
  // earthMesh.rotation.x += 0.001;
  earthMesh.rotation.y += 0.002;
  lightMesh.rotation.y += 0.002;
  cloudsMesh.rotation.y += 0.002;
  fresnelMesh.rotation.y += 0.002;
  // console.log(earthMesh.rotation.x, earthMesh.rotation.y);
  controls.update();

  renderer.render(scene, camera);
}

animate();

