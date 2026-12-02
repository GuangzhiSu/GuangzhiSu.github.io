/* Interactive 3D travel globe for the "fun" page.
   A flat map with visited places highlighted is drawn off-screen with ECharts,
   then wrapped around an echarts-gl globe as its texture. Hovering the globe
   shows the province (China), state (U.S.) or country under the cursor.
   To add a place, add its region name to VISITED. */
(function () {
  const ECHARTS_GL = "https://cdn.jsdelivr.net/npm/echarts-gl@2.0.9/dist/echarts-gl.min.js";

  // Region names as they appear in assets/json/maps/globe.json:
  // China by province ("CN-..."), the U.S. by state ("US-..."), everything else by country.
  const VISITED = [
    "CN-江苏省", "CN-上海市", "CN-北京市", "CN-天津市", "CN-福建省", "CN-新疆维吾尔自治区", "CN-贵州省",
    "CN-山东省", "CN-香港特别行政区", "CN-安徽省", "CN-浙江省", "CN-广西壮族自治区", "CN-湖北省", "CN-云南省",
    "CN-陕西省", "CN-湖南省", "CN-海南省",
    "US-California", "US-Pennsylvania", "US-New York", "US-Massachusetts", "US-New Jersey", "US-Florida",
    "US-Georgia", "US-North Carolina", "US-Missouri", "US-Kentucky",
    "Singapore", "Turkey", "South Korea", "Japan",
  ];

  const CHINA_EN = {
    新疆维吾尔自治区: "Xinjiang", 西藏自治区: "Tibet", 内蒙古自治区: "Inner Mongolia", 青海省: "Qinghai", 四川省: "Sichuan",
    黑龙江省: "Heilongjiang", 甘肃省: "Gansu", 云南省: "Yunnan", 广西壮族自治区: "Guangxi", 湖南省: "Hunan", 陕西省: "Shaanxi",
    广东省: "Guangdong", 吉林省: "Jilin", 河北省: "Hebei", 湖北省: "Hubei", 贵州省: "Guizhou", 山东省: "Shandong", 江西省: "Jiangxi",
    河南省: "Henan", 辽宁省: "Liaoning", 山西省: "Shanxi", 安徽省: "Anhui", 福建省: "Fujian", 浙江省: "Zhejiang", 江苏省: "Jiangsu",
    重庆市: "Chongqing", 宁夏回族自治区: "Ningxia", 海南省: "Hainan", 台湾省: "Taiwan", 北京市: "Beijing", 天津市: "Tianjin",
    上海市: "Shanghai", 香港特别行政区: "Hong Kong", 澳门特别行政区: "Macau",
  };

  const COUNTRY_RENAME = {
    "United States of America": "United States",
    Turkey: "Türkiye",
    "United Republic of Tanzania": "Tanzania",
    "Democratic Republic of the Congo": "DR Congo",
    "Republic of Serbia": "Serbia",
  };

  const VIEWS = {
    world: { coord: [100, 25], distance: 170 },
    china: { coord: [108, 33], distance: 135 },
    usa: { coord: [-92, 38], distance: 135 },
  };

  const visitedSet = new Set(VISITED);
  let chart, textureChart, geoData, regions = [];

  function css(name, fallback) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }
  const isDark = () => document.documentElement.getAttribute("data-theme") === "dark";

  function palette() {
    return isDark()
      ? { ocean: "#0e1622", land: "#3a4252", border: "#56607a", visited: css("--global-theme-color", "#2698ba") }
      : { ocean: "#9fc3e3", land: "#f6f3ec", border: "#bdb6a6", visited: css("--global-theme-color", "#b509ac") };
  }

  // ---------- hover: name lookup ----------

  function displayName(raw) {
    if (raw.startsWith("CN-")) {
      const zh = raw.slice(3);
      const short = zh.replace(/(省|市|壮族自治区|维吾尔自治区|回族自治区|自治区|特别行政区)$/, "");
      return { name: `${CHINA_EN[zh] || short} ${short}`, sub: "China" };
    }
    if (raw.startsWith("US-")) return { name: raw.slice(3), sub: "United States" };
    return { name: COUNTRY_RENAME[raw] || raw, sub: "" };
  }

  function prepareRegions(geo) {
    regions = geo.features.map((f) => {
      const g = f.geometry;
      const polys = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
      let minX = 180, minY = 90, maxX = -180, maxY = -90;
      polys.forEach((poly) =>
        poly[0].forEach(([x, y]) => {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        })
      );
      return { name: f.properties.name, polys, bbox: [minX, minY, maxX, maxY] };
    });
    // Provinces and states first so they win over any overlapping country outline.
    const detail = (r) => (/^(CN|US)-/.test(r.name) ? 0 : 1);
    regions.sort((a, b) => detail(a) - detail(b));
  }

  function inRing(lon, lat, ring) {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i];
      const [xj, yj] = ring[j];
      if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }

  function regionAt(lon, lat) {
    for (const r of regions) {
      const b = r.bbox;
      if (lon < b[0] || lon > b[2] || lat < b[1] || lat > b[3]) continue;
      for (const poly of r.polys) {
        if (!inRing(lon, lat, poly[0])) continue;
        let inHole = false;
        for (let h = 1; h < poly.length; h++) if (inRing(lon, lat, poly[h])) inHole = true;
        if (!inHole) return r.name;
      }
    }
    return null;
  }

  // Screen point -> [lon, lat] on the globe, or null if the cursor is off the globe.
  function screenToLonLat(x, y, el) {
    try {
      const cs = chart.getModel().getComponent("globe").coordinateSystem;
      const ray = cs.viewGL.camera.castRay({ array: [(x / el.clientWidth) * 2 - 1, 1 - (y / el.clientHeight) * 2] });
      const o = ray.origin.array, d = ray.direction.array, R = cs.radius;
      const b = o[0] * d[0] + o[1] * d[1] + o[2] * d[2];
      const c = o[0] * o[0] + o[1] * o[1] + o[2] * o[2] - R * R;
      const disc = b * b - c;
      if (disc < 0) return null;
      const t = -b - Math.sqrt(disc);
      const p = [o[0] + t * d[0], o[1] + t * d[1], o[2] + t * d[2]];
      return [(Math.atan2(-p[2], p[0]) * 180) / Math.PI, (Math.asin(Math.max(-1, Math.min(1, p[1] / R))) * 180) / Math.PI];
    } catch (e) {
      return null;
    }
  }

  function setupHover(el) {
    const tip = document.createElement("div");
    tip.className = "globe-tooltip";
    el.parentElement.appendChild(tip);
    let pending = null, dragging = false;

    function show(x, y) {
      const ll = screenToLonLat(x, y, el);
      const name = ll && regionAt(ll[0], ll[1]);
      if (!name) {
        tip.style.opacity = 0;
        return;
      }
      const d = displayName(name);
      const visited = visitedSet.has(name);
      tip.innerHTML =
        `<strong>${d.name}</strong>` +
        (d.sub ? `<span class="globe-tooltip-sub">${d.sub}</span>` : "") +
        (visited ? `<span class="globe-tooltip-visited">✓ visited</span>` : "");
      const box = el.getBoundingClientRect(), wrap = el.parentElement.getBoundingClientRect();
      tip.style.left = `${x + box.left - wrap.left + 14}px`;
      tip.style.top = `${y + box.top - wrap.top + 14}px`;
      tip.style.opacity = 1;
    }

    el.addEventListener("mousedown", () => (dragging = true));
    window.addEventListener("mouseup", () => (dragging = false));
    el.addEventListener("mousemove", (e) => {
      if (dragging) {
        tip.style.opacity = 0;
        return;
      }
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (pending) cancelAnimationFrame(pending);
      pending = requestAnimationFrame(() => show(x, y));
    });
    el.addEventListener("mouseleave", () => (tip.style.opacity = 0));
    // Touch: tap a region to see its name.
    el.addEventListener("click", (e) => {
      const r = el.getBoundingClientRect();
      show(e.clientX - r.left, e.clientY - r.top);
    });
  }

  // ---------- rendering ----------

  function buildTexture() {
    const p = palette();
    if (textureChart) textureChart.dispose();
    const canvas = document.createElement("canvas");
    textureChart = echarts.init(canvas, null, { width: 4096, height: 2048 });
    textureChart.setOption({
      backgroundColor: p.ocean,
      animation: false,
      geo: {
        map: "travel-globe",
        roam: false,
        silent: true,
        aspectScale: 1,
        boundingCoords: [[-180, 90], [180, -90]],
        left: 0, top: 0, width: "100%", height: "100%",
        label: { show: false },
        itemStyle: { areaColor: p.land, borderColor: p.border, borderWidth: 1.2 },
        regions: VISITED.map((name) => ({
          name,
          itemStyle: { areaColor: p.visited, borderColor: p.border, borderWidth: 1.2 },
        })),
      },
    });
    return textureChart;
  }

  function render(keepView) {
    const el = document.getElementById("travel-globe");
    if (!el || !geoData) return;
    let view = VIEWS.world;
    if (keepView && chart) {
      const vc = chart.getOption().globe[0].viewControl;
      view = { coord: vc.targetCoord || view.coord, distance: vc.distance || view.distance };
    }
    if (!chart) chart = echarts.init(el);
    chart.setOption(
      {
        backgroundColor: "transparent",
        globe: {
          baseTexture: buildTexture(),
          shading: "lambert",
          light: { ambient: { intensity: isDark() ? 0.75 : 0.8 }, main: { intensity: isDark() ? 0.6 : 0.3, alpha: 30, beta: 40 } },
          atmosphere: { show: true, offset: 6, color: isDark() ? "#4aa8ff" : "#7fb3e0", glowPower: isDark() ? 6 : 8, innerGlowPower: isDark() ? 2 : 1 },
          viewControl: {
            autoRotate: true,
            autoRotateSpeed: 6,
            autoRotateAfterStill: 4,
            targetCoord: view.coord,
            distance: view.distance,
            minDistance: 80,
            maxDistance: 320,
            animationDurationUpdate: 1200,
          },
        },
        series: [],
      },
      true
    );
  }

  function flyTo(key) {
    if (!chart) return;
    const v = VIEWS[key];
    chart.setOption({ globe: { viewControl: { targetCoord: v.coord, distance: v.distance, autoRotate: key === "world" } } });
    document.querySelectorAll(".globe-btn").forEach((b) => b.classList.toggle("active", b.dataset.view === key));
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function fail(msg) {
    const el = document.getElementById("travel-globe");
    if (el) el.innerHTML = `<p class="globe-error">${msg}</p>`;
  }

  function init() {
    const root = document.querySelector("[data-map-base]");
    if (!root) return;
    if (typeof echarts === "undefined") return fail("The globe couldn't load. Try refreshing the page.");
    const base = root.getAttribute("data-map-base");

    Promise.all([loadScript(ECHARTS_GL), fetch(base + "globe.json").then((r) => r.json())])
      .then(([, geo]) => {
        geoData = geo;
        echarts.registerMap("travel-globe", geo);
        prepareRegions(geo);
        render(false);
        setupHover(document.getElementById("travel-globe"));
        document.querySelectorAll(".globe-btn").forEach((b) => b.addEventListener("click", () => flyTo(b.dataset.view)));
      })
      .catch((e) => {
        console.error(e);
        fail("The globe couldn't load. Try refreshing the page.");
      });

    window.addEventListener("resize", () => chart && chart.resize());
    new MutationObserver(() => render(true)).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  if (document.readyState === "complete") init();
  else window.addEventListener("load", init);
})();
