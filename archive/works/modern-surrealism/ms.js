(() => {
  'use strict';

  // 나비 설정. speed는 60Hz 기준 기존 속도, wingRate는 원본 애니메이션 배속.
  const settings = {
    count: { desktop: 10, mobile: 5, low: 3 },
    size: [80, 150],
    speed: 0.2,
    wingRate: 0.4,
    rotation: { x: 30, y: 20, z: 80 },
    followMotion: true,
    rgba: [0.4, 0.4, 0.4, 0.4],
    model: './BT1.glb'
  };

  const stage = document.querySelector('#openModal');
  const overlay = document.querySelector('#fullscreenModal');
  const content = overlay.querySelector('.fullscreen-content');
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  let mode = '', suppressHover = false;

  function show(next) {
    const old = mode;
    mode = next;
    overlay.classList.toggle('show', !!mode);
    overlay.setAttribute('aria-hidden', String(!mode));
    stage.setAttribute('aria-expanded', String(!!mode));
    if (mode && !old) overlay.scrollTop = 0;
    if (mode === 'keyboard') content.focus({preventScroll:true});
    if (!mode && old === 'keyboard') stage.focus({preventScroll:true});
  }
  // Use the original image bounds even when the overlay is above the pointer.
  document.addEventListener('pointermove', e => {
    if (!hover.matches || e.pointerType !== 'mouse' || (mode && mode !== 'hover')) return;
    const r = stage.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right &&
      e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) {
      suppressHover = false;
      if (mode) show('');
    } else if (!mode && !suppressHover) show('hover');
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    if (mode === 'hover') show('');
    suppressHover = false;
  });
  stage.addEventListener('click', () => show('tap'));
  overlay.addEventListener('click', () => {
    if (window.getSelection()?.toString()) return;
    suppressHover = true;
    show('');
  });
  stage.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      show('keyboard');
    }
  });
  document.addEventListener('keydown', e => {
    if (mode && (e.key === 'Escape' || e.key === 'Tab')) {
      suppressHover = true;
      show('');
    }
  });

  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = Math.max(0, window.scrollY);
    if (y > 10 && Math.abs(y - lastY) < 3) return;
    document.querySelectorAll('header, .list-toggle').forEach(el =>
      el.classList.toggle('header-hidden', y > 10 && y > lastY));
    lastY = y;
  }, {passive:true});

  async function swarm() {
    const host = document.querySelector('#bt-swarm');
    const [T, {GLTFLoader}] = await Promise.all([
      import('./vendor/three.module.min.js'), import('./vendor/GLTFLoader.js')
    ]);
    const gltf = await new GLTFLoader().loadAsync(settings.model);
    const low = navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2;
    const mobile = matchMedia('(max-width: 768px), (pointer: coarse)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const renderer = new T.WebGLRenderer({alpha:true, antialias:!low, powerPreference:'low-power'});
    renderer.setClearColor(0, 0);
    const scene = new T.Scene();
    const camera = new T.OrthographicCamera(-1,1,1,-1,1,3000);
    camera.position.z = 1500;
    const light = new T.DirectionalLight(0xffffff, 2.4);
    light.position.set(3,5,6);
    scene.add(light, new T.HemisphereLight(0xffffff,0xd1c9ff,1.8));

    // One shared translucent material avoids a full-screen refraction pass.
    const [r,g,b,opacity] = settings.rgba;
    const material = new T.MeshStandardMaterial({
      color: new T.Color(r,g,b), opacity, transparent:true, depthWrite:false,
      side:T.DoubleSide, metalness:0.1, roughness:0.6
    });
    material.forceSinglePass = true;
    gltf.scene.traverse(node => { if (node.isMesh) node.material = material; });
    const bounds = new T.Box3().setFromObject(gltf.scene,true);
    const center = bounds.getCenter(new T.Vector3());
    const span = Math.max(...bounds.getSize(new T.Vector3()).toArray());
    const clip = gltf.animations[0];
    const random = (a,b) => a + (b-a)*Math.random();
    const rad = T.MathUtils.degToRad;
    const rotation = settings.rotation;
    const flock = [];
    let w=0, h=0, frame=0, last=0;

    function add() {
      const pivot = new T.Group();
      const tilt = new T.Group();
      const model = gltf.scene.clone(true);
      model.position.sub(center);
      tilt.rotation.set(rad(rotation.x),rad(rotation.y),rad(rotation.z),'ZYX');
      tilt.add(model);
      pivot.add(tilt);
      scene.add(pivot);
      const mixer = new T.AnimationMixer(model);
      if (clip) {
        const action = mixer.clipAction(clip);
        action.time = random(0,clip.duration);
        action.play();
        mixer.update(0);
      }
      flock.push({pivot,mixer,size:random(...settings.size),vx:random(-2,2),
        vy:random(-2,2),ax:random(-.08,.08),ay:random(-.08,.08),
        x:Math.random()*w,y:Math.random()*h});
    }

    function draw(dt) {
      const step = dt * 60;
      for (const f of flock) {
        if (!f.pivot.visible) continue;
        f.mixer.update(dt * settings.wingRate);
        if (Math.random() < 1 - Math.pow(.98,step)) {
          f.ax=random(-.12,.12); f.ay=random(-.12,.12);
        }
        f.vx=T.MathUtils.clamp(f.vx+f.ax*step,-4,4);
        f.vy=T.MathUtils.clamp(f.vy+f.ay*step,-4,4);
        const pad=f.size;
        f.x+=f.vx*step*settings.speed;
        f.y+=f.vy*step*settings.speed;
        if (f.x < -pad) f.x=w+pad;
        if (f.x > w+pad) f.x=-pad;
        if (f.y < -pad) f.y=h+pad;
        if (f.y > h+pad) f.y=-pad;
        f.pivot.position.set(f.x-w/2,f.y-h/2,0);
        if (settings.followMotion) f.pivot.rotation.z=Math.atan2(f.vy,f.vx);
      }
      renderer.render(scene,camera);
    }

    function tick(now) {
      frame=requestAnimationFrame(tick);
      const elapsed=now-last;
      if (elapsed < 1000/(low||mobile.matches?30:60)-1) return;
      last=now;
      draw(Math.min(.08,elapsed/1000));
    }

    function refresh() {
      cancelAnimationFrame(frame);
      if (document.hidden) return;
      const oldW=w,oldH=h;
      w=host.clientWidth; h=host.clientHeight;
      if (!w || !h) return;
      if (oldW && oldH) for (const f of flock) {
        f.x*=w/oldW; f.y*=h/oldH;
      }
      camera.left=-w/2; camera.right=w/2;
      camera.top=h/2; camera.bottom=-h/2;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,low?1:1.5));
      renderer.setSize(w,h,false);
      const n=low?settings.count.low:mobile.matches?settings.count.mobile:settings.count.desktop;
      while (flock.length<n) add();
      flock.forEach((f,i) => {
        f.pivot.visible=i<n;
        f.pivot.scale.setScalar(f.size*(mobile.matches ? 0.72 : 1)/span);
      });
      draw(0);
      last=performance.now();
      if (!reduced.matches) frame=requestAnimationFrame(tick);
    }
    host.append(renderer.domElement);
    window.addEventListener('resize',refresh);
    window.addEventListener('pageshow',refresh);
    document.addEventListener('visibilitychange',refresh);
    reduced.addEventListener('change',refresh);
    mobile.addEventListener('change',refresh);
    refresh();
  }
  swarm().catch(error => console.warn('Butterfly overlay unavailable',error));
})();
