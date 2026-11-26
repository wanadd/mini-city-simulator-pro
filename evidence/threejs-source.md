## stacks/threejs.csv

### Result 1
- **Category:** Performance
- **Guideline:** InstancedMesh for Repeated Objects
- **Description:** Use THREE.InstancedMesh when rendering 50 or more identical objects. It submits all N transforms in one draw call instead of N draw calls and reduces CPU-GPU communication overhead dramatically.
- **Do:** Use InstancedMesh for any group of 50+ meshes sharing the same geometry and material
- **Don't:** Create 50+ separate Mesh objects with the same geometry and material
- **Code Good:** const COUNT = 500; const iMesh = new THREE.InstancedMesh(geo, mat, COUNT); const matrix = new THREE.Matrix4(); for (let i = 0; i < COUNT; i++) { matrix.setPosition(Math.random()*10, Math.random()*10, Math.random()*10); iMesh.setMatrixAt(i, matrix); } iMesh.instanceMatrix.needsUpdate = true; scene.add(iMesh);
- **Code Bad:** for (let i = 0; i < 500; i++) { scene.add(new THREE.Mesh(geo, mat)); } // 500 separate draw calls per frame
- **Severity:** High
- **Docs URL:** https://threejs.org/docs/#api/en/objects/InstancedMesh
- **Applies To:** threejs 0.185.1
- **Status:** active
- **Verified At:** 2026-08-13

### Result 2
- **Category:** Performance
- **Guideline:** FogExp2 for Depth and Far Culling
- **Description:** Use scene.fog to create atmospheric depth. As a secondary benefit objects that disappear into fog before the far plane stop contributing to draw calls — useful in scenes with large view distances.
- **Do:** Add FogExp2 to scenes with view distances above 100 units for both visual atmosphere and implicit far culling
- **Don't:** Ignore fog in scenes with far:1000+ and many distant objects that contribute tiny pixels per draw call
- **Code Good:** scene.fog = new THREE.FogExp2(0x0a0a0a, 0.02); // exponential — density feels more natural than linear
- **Code Bad:** // far: 2000 with no fog — hundreds of distant objects too small to see still cost draw calls per frame
- **Severity:** Low
- **Docs URL:** https://threejs.org/docs/#api/en/scenes/FogExp2
- **Applies To:** threejs 0.185.1
- **Status:** active
- **Verified At:** 2026-08-13

### Result 3
- **Category:** Geometry
- **Guideline:** Segment Count Budget
- **Description:** Use the minimum segment count that achieves the desired silhouette quality. Hero objects: 32–64 segments. Background objects: 8–16. Particle stand-ins: 6–8. High counts on background geometry waste GPU draw calls with zero visible benefit.
- **Do:** Apply a tiered segment budget based on the visual priority of each object in the scene
- **Don't:** Default every sphere and cylinder to 64+ segments regardless of its role
- **Code Good:** const bgSphere = new THREE.SphereGeometry(0.5, 8, 8); // background const heroSphere = new THREE.SphereGeometry(1, 64, 64); // foreground product
- **Code Bad:** const particleSphere = new THREE.SphereGeometry(0.1, 64, 64); // 64 segments × 1000 particles = massive overdraw
- **Severity:** Medium
- **Docs URL:** https://threejs.org/docs/#api/en/geometries/SphereGeometry
- **Applies To:** threejs 0.185.1
- **Status:** active
- **Verified At:** 2026-08-13

### Result 4
- **Category:** Particles
- **Guideline:** Particle Count Ceiling
- **Description:** Start particle systems at 1000–3000 particles. Beyond 50000 causes sustained frame drops on mid-range mobile. Always test on a real device before increasing the count — desktop and mobile GPU performance ratios can be 10:1.
- **Do:** Start at 3000 particles and profile on actual mobile hardware before raising the limit
- **Don't:** Set particle count at 100000 or higher without any mobile profiling
- **Code Good:** const COUNT = 3000; // safe mobile baseline — profile before going higher const pos = new Float32Array(COUNT * 3);
- **Code Bad:** const COUNT = 150000; // 60fps on desktop — 8fps on a mid-range Android phone
- **Severity:** High
- **Docs URL:** https://threejs.org/docs/#api/en/objects/Points
- **Applies To:** threejs 0.185.1
- **Status:** active
- **Verified At:** 2026-08-13

### Result 5
- **Category:** Particles
- **Guideline:** BufferGeometry Plus Points for Particle Systems
- **Description:** Build all particle systems with BufferGeometry plus a Float32Array position attribute rendered as Points. Never use individual Mesh objects as particles — they cannot scale past a few hundred with good performance.
- **Do:** Use Points plus BufferGeometry for all particle effects
- **Don't:** Create hundreds of individual Mesh objects to simulate a particle system
- **Code Good:** const COUNT = 3000; const geo = new THREE.BufferGeometry(); const pos = new Float32Array(COUNT * 3); for (let i = 0; i < COUNT * 3; i++) pos[i] = (Math.random() - 0.5) * 20; geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const particles = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.05, color: 0xffffff })); scene.add(particles);
- **Code Bad:** for (let i = 0; i < 500; i++) { scene.add(new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), mat)); } // 500 separate draw calls per frame
- **Severity:** High
- **Docs URL:** https://threejs.org/docs/#api/en/objects/Points
- **Applies To:** threejs 0.185.1
- **Status:** active
- **Verified At:** 2026-08-13
