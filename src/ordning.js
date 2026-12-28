// Less work for every dot of the picture, and not one dot of it changed. Tested by /check129.js, measured by /perf13.js
import * as THREE from 'three';
// What is within 30 m is drawn first, so that what stands behind it never has to be painted; the rest by material, which spares the processor (finer steps saved hardly more and cost it a tenth). The ground and other huge pieces come last: they are the dearest, and most of them is hidden. Up to 22 % fewer dots painted
const size = o => o.object.boundingSphere?.radius ?? o.geometry.boundingSphere?.radius ?? 0, HUGE = 70, NEAR = 30;
export const order = (a, b) => a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || (size(a) > HUGE) - (size(b) > HUGE) || (a.z > NEAR) - (b.z > NEAR) || a.material.id - b.material.id || a.z - b.z || a.id - b.id;
// Every see-through surface with two sides has forceSinglePass (the doors have a material for each side, see rooms.js): otherwise three.js draws it twice, and works out its programs anew three times for every picture
// A lamp is only reckoned with where its light reaches, and one that is out (the flash of the gun, nearly always) not at all. Three.js does the whole sum for every lamp and every dot
export function lamps() {
  const C = THREE.ShaderChunk, swap = (k, a, b) => { if (!C[k].includes(a)) return console.warn('three.js has changed: ' + k); C[k] = C[k].replace(a, b); };
  swap('lights_pars_begin', 'vec3 lVector = pointLight.position - geometryPosition;', `vec3 lVector = pointLight.position - geometryPosition;
		if ( pointLight.color == vec3( 0.0 ) || ( pointLight.distance > 0.0 && dot( lVector, lVector ) >= pointLight.distance * pointLight.distance ) ) { light.direction = vec3( 0.0, 1.0, 0.0 ); light.color = vec3( 0.0 ); light.visible = false; return; }`);
}
