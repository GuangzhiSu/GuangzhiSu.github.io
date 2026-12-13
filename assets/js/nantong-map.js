/* Scroll-driven satellite map story of Nantong for /nantong/.
   Leaflet + Esri World Imagery. The map stays pinned while the story steps
   scroll past; each step flies the map to a new view. District outlines are
   hoverable and clickable; the chips above the map jump to a step.
   Boundaries are in WGS-84 (converted from GCJ-02) so they line up with the imagery. */
(function () {
  // ---------------- data ----------------
  const DISTRICTS = {
    崇川区: { en: "Chongchuan", type: "District", note: "The city core. Formed in July 2020 by merging the old Chongchuan and Gangzha districts.", zhType: "区", zhNote: "主城区。2020 年 7 月由原崇川区和港闸区合并设立。", home: true },
    通州区: { en: "Tongzhou", type: "District", note: "Wraps around the core to the north and east; the north end of the Shanghai–Suzhou–Nantong Yangtze bridge lands here.", zhType: "区", zhNote: "环绕主城的北面和东面，沪苏通长江公铁大桥的北岸就在这里。" },
    海门区: { en: "Haimen", type: "District", note: "A county-level city until 2020. Zhang Jian's hometown of Changle is here.", zhType: "区", zhNote: "2020 年前是县级市。张謇的家乡常乐镇在这里。" },
    启东市: { en: "Qidong", type: "County-level city", note: "The eastern tip, where the Yangtze River meets the sea at Yuantuojiao.", zhType: "县级市", zhNote: "南通最东端，长江在圆陀角汇入大海。" },
    如东县: { en: "Rudong", type: "County", note: "A long stretch of Yellow Sea coastline on the city's north side.", zhType: "县", zhNote: "南通北部一段很长的黄海海岸线。" },
    如皋市: { en: "Rugao", type: "County-level city", note: "Famous for longevity and for Shuihui Garden (水绘园).", zhType: "县级市", zhNote: "以长寿和水绘园闻名。" },
    海安市: { en: "Hai'an", type: "County-level city", note: "The western gateway, bordering Taizhou and Yancheng.", zhType: "县级市", zhNote: "南通的西大门，与泰州、盐城相邻。" },
  };

  // [lat, lng, name, zh, group, approximate?, label direction]
  const PLACES = [
    [32.0132, 120.8648, "Nantong Museum", "南通博物苑", "old", false, "right"],
    [32.0186, 120.8604, "Bell Tower", "钟楼", "old", true, "left"],
    [32.0225, 120.8589, "Tianning Temple", "天宁寺", "old", false, "left"],
    [32.0105, 120.8763, "Textile Museum", "南通纺织博物馆", "old", false, "right"],
    [32.0635, 120.8102, "Dasheng Cotton Mill", "大生纱厂", "tangzha", true, "right"],
    [31.981, 120.894, "Municipal Government / CBD", "市政府 · 中央商务区", "new", false, "left"],
    [31.9683, 120.939, "Grand Theatre · Zilang Lake", "南通大剧院 · 紫琅湖", "new", true, "right"],
    [31.9547, 120.8954, "Langshan · Guangjiao Temple", "狼山 · 广教寺", "lang", false, "right"],
    [32.0035, 120.7135, "Shanghai–Suzhou–Nantong Bridge (2020)", "沪苏通长江公铁大桥", "bridge", false, "left"],
    [31.7894, 121.0022, "Sutong Bridge (2008)", "苏通长江大桥", "bridge", false, "right"],
  ];

  const VIEWS = {
    city: { center: [32.17, 121.08], zoom: 9, fit: true, focus: null, groups: ["bridge"] },
    river: { center: [31.93, 120.9], zoom: 10, focus: null, groups: ["bridge"] },
    chongchuan: { center: [31.985, 120.905], zoom: 11, focus: "崇川区", groups: ["old", "tangzha", "new", "lang"] },
    oldtown: { center: [32.0175, 120.8635], zoom: 15, focus: "崇川区", groups: ["old"] },
    tangzha: { center: [32.045, 120.835], zoom: 13, focus: "崇川区", groups: ["tangzha", "old"] },
    newtown: { center: [31.976, 120.915], zoom: 13, focus: "崇川区", groups: ["new", "old"] },
    langshan: { center: [31.958, 120.893], zoom: 14, focus: "崇川区", groups: ["lang"] },
    beyond: { center: [32.17, 121.08], zoom: 9, fit: true, focus: null, groups: ["bridge"] },
  };

  const theme = () => getComputedStyle(document.documentElement).getPropertyValue("--global-theme-color").trim() || "#b509ac";

  let map, districtLayer, placeLayer, current = "city";
  const root = () => document.getElementById("nt-root");
  const lang = () => (root() && root().getAttribute("data-lang") === "zh" ? "zh" : "en");

  // ---------------- districts ----------------
  function districtStyle(feature) {
    const name = feature.properties.name;
    const v = VIEWS[current];
    const isHome = DISTRICTS[name] && DISTRICTS[name].home;
    if (v.focus) {
      const f = name === v.focus;
      return {
        color: f ? theme() : "#ffffff",
        weight: f ? 3 : 1,
        opacity: f ? 1 : 0.6,
        fillColor: "#000",
        fillOpacity: f ? 0 : 0.45,
      };
    }
    return {
      color: isHome ? theme() : "#ffffff",
      weight: isHome ? 3 : 1.5,
      opacity: 0.95,
      fillColor: isHome ? theme() : "#ffffff",
      fillOpacity: isHome ? 0.25 : 0.04,
    };
  }

  function tooltipHtml(name) {
    const d = DISTRICTS[name];
    if (!d) return name;
    if (lang() === "zh") return `<b>${name}</b> ${d.en}<br><span class="nt-tt-type">${d.zhType}</span><br><span class="nt-tt-note">${d.zhNote}</span>`;
    return `<b>${d.en}</b> ${name}<br><span class="nt-tt-type">${d.type}</span><br><span class="nt-tt-note">${d.note}</span>`;
  }

  function onEachDistrict(feature, layer) {
    const name = feature.properties.name;
    layer.bindTooltip(tooltipHtml(name), { sticky: true, direction: "top", className: "nt-tt", opacity: 1 });
    layer.on({
      mouseover: (e) => {
        e.target.setStyle({ fillOpacity: districtStyle(feature).fillOpacity + 0.15, weight: 3 });
      },
      mouseout: (e) => districtLayer.resetStyle(e.target),
      click: () => {
        if (name === "崇川区" && !VIEWS[current].focus) {
          goToStep("chongchuan");
        } else if (DISTRICTS[name] && VIEWS[current].focus !== name) {
          const card = document.getElementById("nt-d-" + DISTRICTS[name].en.toLowerCase().replace(/[^a-z]/g, ""));
          if (card) {
            card.scrollIntoView({ behavior: "smooth", block: "center" });
            card.classList.add("flash");
            setTimeout(() => card.classList.remove("flash"), 1400);
          }
        }
      },
    });
  }

  // ---------------- places ----------------
  function drawPlaces() {
    placeLayer.clearLayers();
    const v = VIEWS[current];
    PLACES.filter((p) => v.groups.includes(p[4])).forEach((p) => {
      const m = L.circleMarker([p[0], p[1]], {
        radius: p[4] === "bridge" ? 6 : 7,
        color: "#ffffff",
        weight: 2,
        fillColor: "#f59e0b",
        fillOpacity: 1,
        className: "nt-pin",
      });
      const label = lang() === "zh" ? `<b>${p[3]}</b><span>${p[2]}${p[5] ? " · 大致位置" : ""}</span>` : `<b>${p[2]}</b><span>${p[3]}${p[5] ? " · approx." : ""}</span>`;
      m.bindTooltip(label, {
        permanent: true,
        direction: p[6] || "right",
        offset: p[6] === "left" ? [-8, 0] : [8, 0],
        className: "nt-label",
        opacity: 1,
      });
      m.addTo(placeLayer);
    });
  }

  // ---------------- navigation ----------------
  function flyTo(key) {
    if (!map || !VIEWS[key]) return;
    current = key;
    const v = VIEWS[key];
    if (districtLayer) districtLayer.setStyle(districtStyle);
    drawPlaces();
    if (v.fit && districtLayer && map.flyToBounds) map.flyToBounds(districtLayer.getBounds(), { padding: [12, 12], duration: 1.6 });
    else if (map.flyTo) map.flyTo(v.center, v.zoom, { duration: 1.6 });
    else map.setView(v.center, v.zoom, { animate: true });
    document.querySelectorAll(".nt-chip").forEach((b) => b.classList.toggle("active", b.dataset.view === key));
    document.querySelectorAll(".nt-step").forEach((s) => s.classList.toggle("is-active", s.dataset.view === key));
  }

  function goToStep(key) {
    const step = document.querySelector(`.nt-step[data-view="${key}"]`);
    if (step) step.scrollIntoView({ behavior: "smooth", block: "center" });
    flyTo(key);
  }

  function setupScroll() {
    const steps = Array.from(document.querySelectorAll(".nt-step"));
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting)[0];
          if (visible && visible.target.dataset.view !== current) flyTo(visible.target.dataset.view);
        },
        { rootMargin: window.innerWidth < 992 ? "-72% 0px -18% 0px" : "-45% 0px -45% 0px", threshold: 0 }
      );
      steps.forEach((s) => io.observe(s));
    }
    document.querySelectorAll(".nt-chip").forEach((b) => b.addEventListener("click", () => goToStep(b.dataset.view)));
  }

  function setLang(l) {
    root().setAttribute("data-lang", l);
    try { localStorage.setItem("nt-lang", l); } catch (e) {}
    document.documentElement.setAttribute("lang", l === "zh" ? "zh-CN" : "en");
    if (districtLayer) districtLayer.eachLayer((layer) => layer.setTooltipContent(tooltipHtml(layer.feature.properties.name)));
    if (placeLayer) drawPlaces();
  }

  function setupLang() {
    document.querySelectorAll(".nt-lang-toggle").forEach((b) => b.addEventListener("click", () => setLang(lang() === "zh" ? "en" : "zh")));
  }

  function init() {
    setupLang();
    const el = document.getElementById("nt-map");
    if (!el) return;
    if (typeof L === "undefined") {
      el.innerHTML = '<p class="nt-error">The map could not load. Try refreshing the page.</p>';
      return;
    }
    const touch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    map = L.map(el, {
      center: VIEWS.city.center,
      zoom: VIEWS.city.zoom,
      minZoom: 7,
      maxZoom: 18,
      scrollWheelZoom: false, // the page scroll drives the story
      dragging: !touch, // keep one-finger page scrolling on phones
      tap: false,
      zoomSnap: 0.25,
    });

    const imagery = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 18,
      attribution: "Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community",
    }).addTo(map);
    const labels = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 18,
      opacity: 0.9,
    });
    const streets = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 18,
      attribution: "Map © Esri",
    });
    L.control.layers({ Satellite: imagery, Streets: streets }, { "Place names": labels }, { position: "topright", collapsed: true }).addTo(map);

    placeLayer = L.layerGroup().addTo(map);

    fetch(el.dataset.geo)
      .then((r) => r.json())
      .then((geo) => {
        districtLayer = (L.geoJSON || L.geoJson)(geo, { style: districtStyle, onEachFeature: onEachDistrict }).addTo(map);
        placeLayer.bringToFront && placeLayer.eachLayer((l) => l.bringToFront());
        map.fitBounds(districtLayer.getBounds(), { padding: [12, 12] });
        drawPlaces();
        setupScroll();
      })
      .catch((e) => console.error(e));
  }

  if (document.readyState === "complete") init();
  else window.addEventListener("load", init);
})();
