(() => {
  'use strict';

  const urlParams = new URLSearchParams(location.search);
  const weather = {
    sunny:  { label: '晴れ', fog: 0xd8e9ef, density: .0012, sky: 0xffffff, background: 0xc7e4f1, light: 1.8, exposure: 1.08, saturation: .98 },
    cloudy: { label: 'くもり', fog: 0xd4dcda, density: .0052, sky: 0xc4cfcc, background: 0xcbd6d3, light: 1.25, exposure: 1.02, saturation: .85 },
    rain:   { label: '雨', fog: 0xaab9b9, density: .0072, sky: 0x9baeb1, background: 0xaabdc0, light: .85, exposure: .96, saturation: .75 },
    snow:   { label: '雪', fog: 0xe6eced, density: .006, sky: 0xe2e8e9, background: 0xe7eef0, light: 1.1, exposure: 1.13, saturation: .78 }
  };
  const weatherParam = urlParams.get('weather');
  const fixedWeather = Object.hasOwn(weather, weatherParam) ? weatherParam : null;
  const previewHeights = { day: 45, twilight: 0, night: -23 };
  const fixedTime = urlParams.get('time');
  const status = document.getElementById('hero-weather');
  const dayLength = 86400000;
  const radians = Math.PI / 180;
  const latitude = 35.7148;
  const longitude = 139.7967;
  let currentWeather = fixedWeather;
  let lastObservedAt = 0;
  let request = null;
  let lastSceneKey;

  // NOAA fractional-year solar approximation, evaluated in UTC at Asakusa.
  // https://gml.noaa.gov/grad/solcalc/solareqns.PDF
  function sunHeight(now) {
    if (Object.hasOwn(previewHeights, fixedTime)) return previewHeights[fixedTime];
    const year = now.getUTCFullYear();
    const start = Date.UTC(year, 0, 1);
    const angle = 2 * Math.PI * (now.getTime() - start - dayLength / 2) / (Date.UTC(year + 1, 0, 1) - start);
    const sin = Math.sin, cos = Math.cos;
    const equation = 229.18 * (.000075 + .001868 * cos(angle) - .032077 * sin(angle)
      - .014615 * cos(2 * angle) - .040849 * sin(2 * angle));
    const declination = .006918 - .399912 * cos(angle) + .070257 * sin(angle)
      - .006758 * cos(2 * angle) + .000907 * sin(2 * angle)
      - .002697 * cos(3 * angle) + .00148 * sin(3 * angle);
    const solarMinutes = now.getUTCHours() * 60 + now.getUTCMinutes() + longitude * 4 + equation;
    const hourAngle = (solarMinutes / 4 - 180) * radians;
    const lat = latitude * radians;
    return Math.asin(sin(lat) * sin(declination) + cos(lat) * cos(declination) * cos(hourAngle)) / radians;
  }

  function smooth(low, high, x) {
    const t = Math.max(0, Math.min(1, (x - low) / (high - low)));
    return t * t * (3 - 2 * t);
  }

  function weatherFor(code, precipitation, clouds) {
    if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snow';
    if (code >= 51 || precipitation > .1) return 'rain';
    if (code >= 2 || clouds >= 58) return 'cloudy';
    return 'sunny';
  }

  function apply() {
    const height = sunHeight(new Date());
    const daytime = smooth(0, 9, height);
    const night = 1 - smooth(-8, 0, height);
    const twilight = 1 - daytime - night;
    const period = height > 5 ? 'day' : height < -5 ? 'night' : 'twilight';
    const labels = { day: '昼', twilight: '薄明', night: '夜' };
    const mode = currentWeather || 'sunny';
    const sky = weather[mode];
    const label = '浅草の' + labels[period] + (currentWeather ? '・' + sky.label : '');
    if (status && status.textContent !== label) status.textContent = label;
    document.body.dataset.weather = mode;
    document.body.dataset.time = period;

    const world = window.__kage;
    if (!world?.scene?.fog) return;
    const highSun = smooth(9, 63, height);
    const key = [mode, daytime.toFixed(4), night.toFixed(4), highSun.toFixed(3)].join('/');
    if (key === lastSceneKey) return;
    lastSceneKey = key;
    document.body.dataset.weatherScene = 'connected';
    const { scene, WORLD, POST, renderer } = world;
    const mix = (day, dusk, dark) => day * daytime + dusk * twilight + dark * night;
    const colour = (day, dusk, dark) => new THREE.Color(day).multiplyScalar(daytime)
      .add(new THREE.Color(dusk).convertSRGBToLinear().multiplyScalar(twilight))
      .add(new THREE.Color(dark).convertSRGBToLinear().multiplyScalar(night));

    const overcast = mode !== 'sunny';
    WORLD.sunlitSky.value = overcast ? 0 : daytime;
    WORLD.floorMat.roughness = 0.91 - daytime * (mode === 'rain' ? .42 : 0);
    const lamp = mix(.08, .67, 1);
    WORLD.nightLighting = lamp;
    WORLD.floorMat.color.setRGB(mix(.49,.22,.085),mix(.47,.21,.099),mix(.43,.23,.135));
    scene.fog.color.copy(colour(sky.fog, overcast ? 0x62707b : 0x9e7478, overcast ? 0x263444 : 0x192c46));
    scene.fog.density = sky.density + .0018 * twilight + .001 * night;
    scene.background.copy(colour(sky.background, 0x9a798c, 0x101c35));
    WORLD.sky.material.color.copy(colour(sky.sky, overcast ? 0x8e9199 : 0xbb8491, overcast ? 0x29364a : 0x0a1731));

    WORLD.key.color.copy(colour(overcast ? 0xe8eff5 : 0xffe5bf, 0xffb18a, 0xffbc86));
    WORLD.key.intensity = mix(overcast ? sky.light*.48 : 1.6 + .48*highSun, .95, .32);
    WORLD.hemi.intensity = mix(overcast ? 1.07 : .72, .64, .40);
    WORLD.hemi.color.copy(colour(0xdceeff, 0xb9c2df, 0x9db5e6));
    WORLD.hemi.groundColor.copy(colour(0x5f6657, 0x9a7059, 0x785643));
    WORLD.skyFill.color.copy(colour(0xbddff0, 0xadbbde, 0x92b0ef));
    WORLD.skyFill.intensity = mix(overcast ? .53 : .33, .53, .46);
    WORLD.courtLamps.forEach(light => { light.intensity = light.userData.litIntensity * lamp; });
    WORLD.lanternGlows?.forEach(glow => { glow.material.opacity = .54 * lamp; });
    WORLD.lanternPanes?.forEach(pane => { pane.color.setRGB(mix(.65, 1.5, 2.3), mix(.46, .54, .63), mix(.28, .20, .16)); });
    WORLD.templeLights?.forEach(material => { material.emissiveIntensity = mix(.025, .32, .64); });
    WORLD.fg?.forEach(mesh => { mesh.material.color.copy(colour(0xffffff, 0xa7a2ad, 0x596b82)); });
    WORLD.ridges?.forEach(mesh => { mesh.material.color.copy(colour(mesh.userData.dayTint, 0x637985, 0x33475e)); });

    if (WORLD.rain) {
      WORLD.rain.visible = mode === 'rain';
      WORLD.rain.layers.enable(0);
    }
    WORLD.ripples?.forEach(ripple => { ripple.visible = mode === 'rain'; });
    if (WORLD.leaves?.mesh) WORLD.leaves.mesh.visible = mode !== 'snow';
    const exposure = sky.exposure * mix(overcast ? .97 : .85, .95, .91);
    if (POST.comp) {
      POST.comp.uniforms.uExp.value = exposure;
      POST.comp.uniforms.uSat.value = sky.saturation;
      POST.comp.uniforms.uBloom.value = mix(.048, .18, .23);
    } else renderer.toneMappingExposure = exposure;
  }

  async function updateWeather() {
    if (fixedWeather || request || document.hidden) return;
    const controller = new AbortController();
    request = controller;
    const timeout = setTimeout(() => controller.abort(), 6500);
    try {
      const url = 'https://api.open-meteo.com/v1/forecast?latitude=35.7148&longitude=139.7967&current=weather_code,cloud_cover,precipitation&timezone=Asia%2FTokyo&forecast_days=1';
      const response = await fetch(url, { signal: controller.signal, cache: 'no-store' });
      if (!response.ok) return;
      const { current } = await response.json();
      if (Number.isFinite(current?.weather_code)) {
        currentWeather = weatherFor(current.weather_code, current.precipitation, current.cloud_cover);
        lastObservedAt = Date.now();
        apply();
      }
    } catch {
      // The local sun clock works even when the forecast is unavailable.
    } finally {
      clearTimeout(timeout);
      request = null;
    }
  }

  function refresh() {
    if (document.hidden) return;
    if (!fixedWeather && lastObservedAt && Date.now() - lastObservedAt > 60 * 60 * 1000) currentWeather = null;
    apply();
    if (Date.now() - lastObservedAt >= 15 * 60 * 1000) updateWeather();
  }

  addEventListener('asakusa-scene-ready', apply);
  addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
  setInterval(refresh, 60 * 1000);
  refresh();
})();
