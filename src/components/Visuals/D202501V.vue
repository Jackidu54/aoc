<script setup lang="ts">
import {onMounted, Ref, ref, watch} from "vue";
import * as THREE from 'three';


const props = defineProps(['dayInput'])

let result1: Ref<number[]> = ref([])
let currentNumber: Ref<string> = ref("")

watch(() => props.dayInput, (newval: string) => {
  result1.value = newval.replace(/L/g, "-").replace(/R/g, "").split('\n')
      .map(i => parseInt(i))

})


onMounted(() => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);


  let geometry = new THREE.CylinderGeometry(11.5, 11.5, 2);
  let material = new THREE.MeshBasicMaterial({color: 0xffffff});
  const fond = new THREE.Mesh(geometry, material);
  fond.rotation.x = Math.PI / 2
  scene.add(fond);

  geometry = new THREE.CylinderGeometry(10, 10, 2);
  material = new THREE.MeshBasicMaterial({color: 0xa0a3a8});
  const horloge = new THREE.Mesh(geometry, material);

  const flecheMaterial = new THREE.LineBasicMaterial({color: 0x000000});
  const flecheGeometry = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 0, 1),
    new THREE.Vector3(0, 18, 1),
  ]);
  const fleche = new THREE.Line(flecheGeometry, flecheMaterial);
  horloge.add(fleche);
  horloge.rotation.x = Math.PI / 2
  scene.add(horloge);


  const points = [];
  for (let i = 0; i < 100; i++) {
    const teta = i * Math.PI * 2 / 100
    points.push(new THREE.Vector3(0 + 11 * Math.cos(teta), 0 + 11 * Math.sin(teta), 1));
    points.push(new THREE.Vector3(0 + 10 * Math.cos(teta), 0 + 10 * Math.sin(teta), 1));
    points.push(new THREE.Vector3(0 + 11 * Math.cos(teta), 0 + 11 * Math.sin(teta), 1));
  }
  const lineMaterial = new THREE.LineBasicMaterial({color: 0x000000});
  const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
  const line = new THREE.Line(lineGeometry, lineMaterial);
  scene.add(line);

  camera.position.z = 20;

  const renderer = new THREE.WebGLRenderer();
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.getElementById("threeContainer")!.appendChild(renderer.domElement);

  let buffer: number[] = []
  let counter = 0
  const nbPasByChange = 50
  let rotationStep = 0
  function animate() {
    if (result1.value.length > 0) {
      if (counter === 0) {
        if (buffer.length === 0) {
          buffer = result1.value.map(i => i)
          horloge.rotation.y = 0 ;
        }
        const nbr = buffer.shift()!
        currentNumber.value = (Math.sign(nbr) === 1 ? "R" : "L") + (nbr * Math.sign(nbr))
        rotationStep = nbr/nbPasByChange* Math.PI * 2 / 100
        counter = nbPasByChange

      } else {
        horloge.rotation.y += rotationStep ;
        counter = counter - 1;
      }
    }
    renderer.render(scene, camera);

  }

  renderer.setAnimationLoop(animate);
})


</script>

<template>
  <div id="threeContainer">
    <div id="info">{{currentNumber}}</div>

  </div>
</template>

<style scoped>
#info {
  position: relative;
  top: 30px;
  width: 100%;
  text-align: center;
  z-index: 100;
  display:block;
  color: #646cff;
}
</style>