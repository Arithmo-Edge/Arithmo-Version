/**
 * Arithmo-Edge: Interactive 3D Polyhedron & Cosmic Lattice Background
 * Non-blocking Three.js WebGL engine (z-index: 0, pointer-events: none).
 * Renders a slowly rotating 3D stellated polyhedron + geodesic lattice with
 * electric-cyan (#00f0ff), royal-violet (#8b5cf6), and laser-amber (#f59e0b)
 * vertex nodes, scaling particle density down cleanly on mobile (<768px) and
 * respecting prefers-reduced-motion: reduce and software WebGL pacing.
 */

const THREE_ESM_URL = 'https://esm.sh/three@0.174.0';

let initialized = false;
let cleanupFn = null;

/**
 * Probes WebGL2 renderer string to detect software rasterizers (SwiftShader/llvmpipe)
 * so we pace draws safely via fenceSync + finish polling instead of saturating CPU.
 */
function detectSoftwareWebGL() {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) {
      return { supported: false, isSoftware: false };
    }
    const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = debugExt ? String(gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL) || '') : '';
    const isSoftware = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(renderer);
    const loseCtx = gl.getExtension('WEBGL_lose_context');
    if (loseCtx) {
      loseCtx.loseContext();
    }
    return { supported: true, isSoftware };
  } catch {
    return { supported: false, isSoftware: false };
  }
}

/**
 * Software-GL safe frame pacing using WebGL2 fenceSync polling or fallback timeout.
 */
function scheduleAfterDraw(gl, fn) {
  if (!gl || typeof gl.fenceSync !== 'function') {
    setTimeout(() => requestAnimationFrame(fn), 60);
    return;
  }
  try {
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const start = performance.now();
    const poll = () => {
      if (!sync) {
        requestAnimationFrame(fn);
        return;
      }
      const status = gl.clientWaitSync(sync, 0, 0);
      if (status === gl.ALREADY_SIGNALED || status === gl.CONDITION_SATISFIED || performance.now() - start > 80) {
        gl.deleteSync(sync);
        requestAnimationFrame(fn);
      } else {
        setTimeout(poll, 2);
      }
    };
    setTimeout(poll, 0);
  } catch {
    setTimeout(() => requestAnimationFrame(fn), 60);
  }
}

export async function initCosmicWebGLBackground() {
  if (initialized) return cleanupFn;
  initialized = true;

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return null;
  }

  const probe = detectSoftwareWebGL();
  if (!probe.supported) {
    return null;
  }

  let THREE;
  try {
    THREE = await import(/* @vite-ignore */ THREE_ESM_URL);
  } catch {
    return null;
  }

  const existing = document.getElementById('ae-webgl-bg');
  if (existing) {
    existing.remove();
  }

  const canvas = document.createElement('canvas');
  canvas.id = 'ae-webgl-bg';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReduced = reducedMotionQuery.matches;
  const isMobileViewport = () => window.innerWidth < 768;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !probe.isSoftware,
      alpha: true,
      powerPreference: 'low-power',
    });
  } catch {
    canvas.remove();
    return null;
  }

  const maxDpr = probe.isSoftware ? 1 : Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(maxDpr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.setClearColor(0x050814, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 120);
  camera.position.set(0, 0.25, 16.5);

  const polyGroup = new THREE.Group();
  scene.add(polyGroup);

  // Outer stellated icosahedral lattice (electric cyan #00f0ff)
  const outerGeo = new THREE.IcosahedronGeometry(5.2, isMobileViewport() ? 0 : 1);
  const outerWireGeo = new THREE.WireframeGeometry(outerGeo);
  const outerMat = new THREE.LineBasicMaterial({
    color: 0x00f0ff,
    transparent: true,
    opacity: 0.14,
  });
  const outerLattice = new THREE.LineSegments(outerWireGeo, outerMat);
  polyGroup.add(outerLattice);

  // Mid dual-octahedral geodesic wireframe (royal violet #8b5cf6)
  const midGeo = new THREE.OctahedronGeometry(3.45, 1);
  const midWireGeo = new THREE.WireframeGeometry(midGeo);
  const midMat = new THREE.LineBasicMaterial({
    color: 0x8b5cf6,
    transparent: true,
    opacity: 0.2,
  });
  const midLattice = new THREE.LineSegments(midWireGeo, midMat);
  midLattice.rotation.set(0.45, 0.65, 0.2);
  polyGroup.add(midLattice);

  // Inner golden stellated dodecahedron accent (laser amber #f59e0b)
  const innerGeo = new THREE.DodecahedronGeometry(1.9, 0);
  const innerEdgesGeo = new THREE.EdgesGeometry(innerGeo);
  const innerMat = new THREE.LineBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.22,
  });
  const innerLattice = new THREE.LineSegments(innerEdgesGeo, innerMat);
  polyGroup.add(innerLattice);

  // Vertex starfield / cosmic nodes scaled down cleanly on <768px
  const particleCount = isMobileViewport() ? 90 : probe.isSoftware ? 110 : 220;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);

  const palette = [
    new THREE.Color(0x00f0ff), // Electric cyan
    new THREE.Color(0x8b5cf6), // Royal violet
    new THREE.Color(0xf59e0b), // Laser amber
  ];

  for (let i = 0; i < particleCount; i++) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const radius = 5.4 + (i % 7) * 1.15;

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
    positions[i * 3 + 2] = radius * Math.cos(phi) - 1.5;

    const c = palette[i % palette.length];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const pointsGeo = new THREE.BufferGeometry();
  pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  pointsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const pointsMat = new THREE.PointsMaterial({
    size: isMobileViewport() ? 0.085 : 0.1,
    vertexColors: true,
    transparent: true,
    opacity: 0.65,
    sizeAttenuation: true,
  });
  const nodeCloud = new THREE.Points(pointsGeo, pointsMat);
  polyGroup.add(nodeCloud);

  // Subtle pointer parallax without blocking scroll or clicks
  let targetTiltX = 0;
  let targetTiltY = 0;
  const onPointerMove = (event) => {
    if (prefersReduced || isMobileViewport()) return;
    const nx = event.clientX / Math.max(1, window.innerWidth) - 0.5;
    const ny = event.clientY / Math.max(1, window.innerHeight) - 0.5;
    targetTiltY = nx * 0.22;
    targetTiltX = ny * 0.16;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  // Offset polyhedron gracefully toward upper-right on desktop hero, centered on mobile
  const applyCompositionOffset = () => {
    if (isMobileViewport()) {
      polyGroup.position.set(0, 0.5, -1.5);
      polyGroup.scale.setScalar(0.84);
    } else {
      polyGroup.position.set(2.4, 0.2, 0);
      polyGroup.scale.setScalar(1);
    }
  };
  applyCompositionOffset();

  const onResize = () => {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    applyCompositionOffset();
    if (prefersReduced) {
      renderer.render(scene, camera);
    }
  };
  window.addEventListener('resize', onResize, { passive: true });

  let stopped = false;
  let contextLost = false;
  let rafId = 0;
  let lastTime = performance.now();

  const glContext = renderer.getContext();

  const renderFrame = (now) => {
    if (stopped || contextLost) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    if (!prefersReduced) {
      outerLattice.rotation.y += dt * 0.085;
      outerLattice.rotation.x += dt * 0.032;

      midLattice.rotation.y -= dt * 0.11;
      midLattice.rotation.z += dt * 0.045;

      innerLattice.rotation.x += dt * 0.14;
      innerLattice.rotation.y += dt * 0.095;

      nodeCloud.rotation.y += dt * 0.042;

      polyGroup.rotation.x += (targetTiltX - polyGroup.rotation.x) * 0.04;
      polyGroup.rotation.y += (targetTiltY - polyGroup.rotation.y) * 0.04;
    }

    renderer.render(scene, camera);

    if (prefersReduced) {
      return;
    }

    if (probe.isSoftware) {
      scheduleAfterDraw(glContext, renderFrame);
    } else {
      rafId = requestAnimationFrame(renderFrame);
    }
  };

  const onMotionChange = (e) => {
    prefersReduced = e.matches;
    if (prefersReduced) {
      cancelAnimationFrame(rafId);
      renderer.render(scene, camera);
    } else if (!stopped && !contextLost) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    }
  };
  reducedMotionQuery.addEventListener('change', onMotionChange);

  const onContextLost = (e) => {
    e.preventDefault();
    contextLost = true;
    cancelAnimationFrame(rafId);
  };
  const onContextRestored = () => {
    contextLost = false;
    lastTime = performance.now();
    if (prefersReduced) {
      renderer.render(scene, camera);
    } else {
      rafId = requestAnimationFrame(renderFrame);
    }
  };
  canvas.addEventListener('webglcontextlost', onContextLost, false);
  canvas.addEventListener('webglcontextrestored', onContextRestored, false);

  // Render initial frame immediately, continue loop unless reduced motion
  renderer.render(scene, camera);
  if (!prefersReduced) {
    rafId = requestAnimationFrame(renderFrame);
  }

  cleanupFn = () => {
    stopped = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', onResize);
    reducedMotionQuery.removeEventListener('change', onMotionChange);
    canvas.removeEventListener('webglcontextlost', onContextLost);
    canvas.removeEventListener('webglcontextrestored', onContextRestored);
    outerGeo.dispose();
    outerWireGeo.dispose();
    outerMat.dispose();
    midGeo.dispose();
    midWireGeo.dispose();
    midMat.dispose();
    innerGeo.dispose();
    innerEdgesGeo.dispose();
    innerMat.dispose();
    pointsGeo.dispose();
    pointsMat.dispose();
    renderer.dispose();
    canvas.remove();
    initialized = false;
  };

  return cleanupFn;
}
