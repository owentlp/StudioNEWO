/* plasma.js : the glow inside HALO's globe, and its dimmer (24 Dec 2026).
   Loaded by js/project.js only when a product has  plasma: true  in js/projects-data.js.

   The GLB (Pipeline export_web.py, "web_gas") carries
     WEB_Gas     a plain sphere inside the globe. Drawn here as a cloud: a bright core low in the globe, a soft
                 red haze that fills it. Same formula as the renders (newo_common.py add_gas): each cloud is summed
                 exactly along the line of sight, so it is round and soft from every side.
     WEB_Globe   the glass: clear face on, reflections and a rim at the edge.
     the wood    the glow's light on the shelf and panel is baked into the emissive maps and dims with it.
   The room light goes down as the lamp comes up, so the wood takes the glow's colour.
   Lift the globe off the coil (exploded view) and the gas goes out, as on the real lamp.
   If the viewer's insides ever change and this cannot run, attach() returns null and project.js dims the plain materials. */
(function(){
  // size in globe radii, strength, colour (linear), dimmer power. Same as "gas" in HALO's render manifest, fitted to the photos of
  // the real lamp (25 Dec 2026): one deep neon red; the core is only so strong that it burns out to yellow and white. Dimmed, it goes back to orange.
  var LOBES = [[0.36, 29.0, [1.0, 0.42, 0.065], 1.9], [1.15, 1.9, [1.0, 0.051, 0.03], 0.35]];
  var SQUASH = 1.2, SHRINK = 0.12;           // the cloud is wider than tall; how much smaller it gets near off
  var CORE = -0.33, WALL = 1.06;              // core height in globe radii; globe radius over gas sphere radius
  var DAY = 0.62, ROOM = 0.10, WARM = [1.0, 0.92, 0.80], WOOD = 2.6;               // room light with the lamp off, and full on (1 = the site's plain studio light); its warm tint; the glow's light on the wood
  var TAU = 0.07, OUT_MM = 28;               // the graphic's easing; lift at which the gas is out

  function attach(mv, scene){
    if(!scene || !scene.traverse) return null;
    var gas = null, lit = [], solid = [], globe = null, coil = null, live = true;
    scene.traverse(function(o){
      if(!o.isMesh || !o.material) return;
      var m = o.material, n = m.name || "";
      if(/^WEB_Gas/.test(n)) gas = o;
      else if(/^WEB_Globe/.test(n)) globe = o;
      if(m.color && !/^WEB_(Gas|Globe)/.test(n) && solid.indexOf(m) < 0) solid.push(m);
      if(m.emissiveMap && lit.indexOf(m) < 0) lit.push(m);
      if(/^WEB_Paint_Gloss_Red/.test(n)) coil = o;                 // the coil stays put in every stage
    });
    if(!gas || !gas.material.isMeshStandardMaterial) return null;

    solid.forEach(function(m){ m.color.setRGB(m.color.r * WARM[0], m.color.g * WARM[1], m.color.b * WARM[2]); });     // a warmer room

    var u = { uB:{ value:1 }, uR:{ value:1 }, uC:{ value:null }, uO:{ value:null } }, V3 = gas.position.constructor;
    gas.geometry.computeBoundingBox();
    var bb = gas.geometry.boundingBox, mid = bb.min.clone().add(bb.max).multiplyScalar(0.5), R = (bb.max.y - bb.min.y) / 2;
    u.uR.value = R; u.uO.value = mid; u.uC.value = new V3(mid.x, mid.y + CORE * R * WALL, mid.z);

    function f(x){ return x.toFixed(4); }
    gas.material.onBeforeCompile = function(sh){
      for(var k in u) sh.uniforms[k] = u[k];
      sh.vertexShader = "varying vec3 vGp; varying vec3 vGc;\n" + sh.vertexShader.replace("#include <project_vertex>",
        "#include <project_vertex>\n vGp = position; vGc = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;");
      sh.fragmentShader = "varying vec3 vGp; varying vec3 vGc; uniform float uB; uniform float uR; uniform vec3 uC; uniform vec3 uO;\n" +
        sh.fragmentShader.replace("#include <opaque_fragment>",
        "vec3 gd = normalize(vGp - vGc); float g0 = length(cross(vGp - uO, gd)) / uR, gb = length(cross((vGp - uC) * vec3(1.0, " + f(SQUASH) + ", 1.0), normalize(gd * vec3(1.0, " + f(SQUASH) + ", 1.0)))) / (uR * " + f(WALL) + ");\n" +
        "float ge = 1.0 - exp(-4.0 * sqrt(max(1.0 - g0 * g0, 0.0))), gz = " + f(1 - SHRINK) + " + " + f(SHRINK) + " * uB; vec3 gl = vec3(0.0);\n" +
        LOBES.map(function(L){ return "{ float q = gb / (" + f(L[0]) + " * gz); gl += vec3(" + L[2].map(f).join(",") + ") * (" + f(L[1]) + " * pow(uB, " + f(L[3]) + ") * min(1.0, uB / 0.06) * exp(-q * q)); }\n"; }).join("") +
        "gl = 1.0 - exp(-gl * ge * 1.15); float gm = max(gl.r, max(gl.g, gl.b)); float gA = 1.0 - exp(-3.2 * gm * gm);\n" +
        "gl_FragColor = vec4(gl / max(gA, 1e-4), gA);");
    };
    // bright light burns each colour channel out in turn, as on film: red, orange, yellow, white. Left to the viewer it turned salmon pink.
    lit.forEach(function(m){
      m.onBeforeCompile = function(sh){
        sh.fragmentShader = sh.fragmentShader.replace("#include <emissivemap_fragment>",
          "#include <emissivemap_fragment>\n totalEmissiveRadiance = 0.80 * (1.0 - exp(-totalEmissiveRadiance * vec3(1.7, 1.45, 0.8)));");
      };
      m.customProgramCacheKey = function(){ return "newo-lit"; };
      m.needsUpdate = true;
    });
    gas.material.customProgramCacheKey = function(){ return "newo-gas"; };
    gas.material.transparent = true; gas.material.depthWrite = false; gas.material.needsUpdate = true; gas.renderOrder = 1;

    if(globe && globe.material.isMeshStandardMaterial){
      globe.material.onBeforeCompile = function(sh){
        sh.fragmentShader = sh.fragmentShader.replace("#include <opaque_fragment>",
          "float gf = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 3.0), gs = max(totalSpecular.r, max(totalSpecular.g, totalSpecular.b));\n" +
          "float gk = clamp(mix(0.02, 0.42, gf) + gs * 0.6, 0.0, 1.0);\n" +
          "gl_FragColor = vec4((diffuseColor.rgb * mix(0.02, 0.18, gf) + totalSpecular) / max(gk, 1e-3), gk);");
      };
      globe.material.customProgramCacheKey = function(){ return "newo-globe"; };
      globe.material.transparent = true; globe.material.depthWrite = false; globe.material.needsUpdate = true; globe.renderOrder = 2;
    }

    // the globe's height over the coil: read from the scene, so it follows the explode at any speed
    // (over the coil, not over the page's origin: the viewer shifts the whole model to frame it)
    function height(){
      gas.updateWorldMatrix(true, false); if(coil) coil.updateWorldMatrix(true, false);
      return gas.matrixWorld.elements[13] - (coil ? coil.matrixWorld.elements[13] : 0);
    }
    var rest = height(), want = 1, now = 1, raf = 0, last = 0;
    function put(){
      var up = Math.max(0, height() - rest) * 1000 / OUT_MM, near = Math.max(0, 1 - up); near = near * near * (3 - 2 * near);
      var b = now * near; u.uB.value = b; gas.visible = b > 0.002;
      lit.forEach(function(m){ m.emissiveIntensity = WOOD * Math.pow(b, 1.6); });
      if("environmentIntensity" in scene) scene.environmentIntensity = ROOM + (DAY - ROOM) * Math.pow(1 - b, 1.5);     // the room fades as the lamp comes up, as in the photos
      if(scene.queueRender) scene.queueRender();
    }
    function step(t){
      raf = 0; if(!live) return;
      var dt = Math.min(0.05, Math.max(0, (t - last) / 1000)); last = t;
      now += (want - now) * (1 - Math.exp(-dt / TAU)); if(Math.abs(want - now) < 0.002) now = want;
      put(); if(now !== want) raf = requestAnimationFrame(step);
    }
    put();
    return {
      level: function(v, jump){
        want = Math.max(0, Math.min(1, v));
        if(jump || matchMedia("(prefers-reduced-motion:reduce)").matches){ now = want; put(); return; }
        if(!raf){ last = performance.now(); raf = requestAnimationFrame(step); }
      },
      moved: put,                              // call when the parts have moved
      stop: function(){ live = false; cancelAnimationFrame(raf); if("environmentIntensity" in scene) scene.environmentIntensity = 1; }
    };
  }
  window.NEWO_PLASMA = { attach: attach };
})();
