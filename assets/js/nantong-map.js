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

  // Places. photo = Wikimedia Commons file name (hot-linked with credit).
  const PLACES = [
    { ll: [32.0132, 120.8648], en: "Nantong Museum", zh: "南通博物苑", g: "old", dir: "right",
      photo: "The South Building of Nantong Museum 01 2013-01.JPG",
      den: "Founded by Zhang Jian in 1905, China's first public museum, a garden and museum in one.",
      dzh: "1905 年由张謇创办的中国第一座公共博物馆，园馆一体。" },
    { ll: [32.0223, 120.8597], en: "Nantong High School", zh: "南通中学", g: "old", dir: "right",
      photo: "Nantong Middle School - Campus 1.JPG",
      den: "Founded by Zhang Jian in 1909 as the city's first modern secondary school.",
      dzh: "1909 年由张謇创办，是南通第一所新式中学。" },
    { ll: [32.0196, 120.8601], en: "Bell Tower", zh: "钟楼", g: "old", dir: "left",
      photo: "Nantong Bell Tower and Watch Tower 06 2013-01.jpg",
      den: "Western-style clock tower of 1914 at the head of Nan Dajie, with the Yuan-dynasty watchtower behind it and Nantong High School right behind that.",
      dzh: "1914 年建成的西式钟楼，位于南大街北端；身后是元代谯楼，再往北就是南通中学。" },
    { ll: [32.0225, 120.8589], en: "Tianning Temple", zh: "天宁寺", g: "old", dir: "left",
      photo: "Tianning Temple in Nantong 41 2013-01.jpg",
      den: "First built in 863, the oldest temple in the city, with the Guangxiao Pagoda.",
      dzh: "始建于 863 年，城里最古老的寺庙，寺内有光孝塔。" },
    { ll: [32.0158, 120.8658], en: "Hao River", zh: "濠河", g: "old", dir: "bottom",
      photo: "Nantong skyline flanking the Hao River.jpg",
      den: "The ancient moat around the old town, about 10 km long: the city's \"emerald necklace.\"",
      dzh: "环绕老城的古护城河，周长约 10 公里，被称为南通的“翡翠项链”。" },
    { ll: [32.0176, 120.8607], en: "Nan Dajie", zh: "南大街", g: "old", dir: "right",
      den: "The old town's main shopping street, running south from the Bell Tower; Nantong's busiest commercial street.",
      dzh: "从钟楼往南延伸的老城主街，南通最繁华的商业街。" },
    { ll: [32.0105, 120.8763], en: "Textile Museum", zh: "南通纺织博物馆", g: "old", dir: "right",
      den: "A museum of the textile industry that made modern Nantong.",
      dzh: "讲述成就近代南通的纺织工业的博物馆。" },
    { ll: [32.0653, 120.8057], en: "Dasheng Cotton Mill", zh: "大生纱厂", g: "tangzha", dir: "right",
      photo: "Dasheng Cotton Mill in Nantong, Jiangsu, China 20260220-2.jpg",
      den: "Founded by Zhang Jian in 1895 on the canal at Tangzha; its clock tower still rings on the hour.",
      dzh: "1895 年张謇在唐闸运河边创办，纱厂钟楼至今整点报时。" },
    { ll: [31.981, 120.894], en: "Municipal Government / CBD", zh: "市政府 · 中央商务区", g: "new", dir: "left",
      den: "The new civic center along Century Avenue.",
      dzh: "沿世纪大道发展起来的新城中心。" },
    { ll: [31.9673, 120.9366], en: "Grand Theatre · Zilang Lake", zh: "南通大剧院 · 紫琅湖", g: "new", dir: "right",
      den: "Paul Andreu's theatre with five petal-like halls on the gourd-shaped Zilang Lake.",
      dzh: "保罗·安德鲁设计的大剧院，五个演出厅像五片花瓣，立在葫芦形的紫琅湖畔。" },
    { ll: [31.9789, 120.8932], en: "Nantong Library", zh: "南通市图书馆", g: "new", dir: "right",
      den: "The city library on Chongwen Road by Library station (Metro Line 1); on holidays readers queue before 8 am.",
      dzh: "崇文路上的市图书馆，紧挨地铁 1 号线图书馆站；寒暑假一大早门口就排起长队。" },
    { ll: [31.9687, 120.8906], en: "Sports & Exhibition Center", zh: "南通体育会展中心", g: "new", dir: "left",
      den: "Nicknamed the \"Southern Bird's Nest\": opened in 2006 for the 16th Jiangsu Games, the first stadium in China with a giant retractable roof. Home ground of Nantong in the 2025 Jiangsu city football league.",
      dzh: "人称“南鸟巢”，2006 年为江苏省第十六届运动会建成，是国内首座采用巨型活动开启式屋盖的体育场，2025 年苏超南通队主场。" },
    { ll: [31.9746, 120.9087], en: "Nantong University", zh: "南通大学", g: "new", dir: "right",
      photo: "Nantong University.jpg",
      den: "Main (Seyuan) campus; history traces back to 1912. Metro Line 1's Nantong University station is at the north gate.",
      dzh: "啬园主校区，办学历史可追溯到 1912 年，地铁 1 号线南通大学站就在北门。" },
    { ll: [31.9547, 120.8954], en: "Langshan · Guangjiao Temple", zh: "狼山 · 广教寺", g: "lang", dir: "right",
      photo: "Nantong Langshan Scenic Spot (Wolf Hill).jpg",
      den: "About 107 m high, with Guangjiao Temple (founded 669) on the summit.",
      dzh: "海拔约 107 米，山顶的广教寺始建于 669 年。" },
    { ll: [31.959, 120.8988], en: "Nantong Botanical Garden", zh: "南通植物园", g: "lang", dir: "right",
      den: "Opened in 2018 inside Langshan National Forest Park: about 125 ha of themed gardens, from roses and lotus to medicinal plants.",
      dzh: "2018 年开放，位于狼山国家森林公园内，占地约 125 公顷，月季、荷花、药用植物等专类园各有看点。" },
    { ll: [31.9665, 120.8645], en: "Binjiang Park", zh: "滨江公园", g: "lang", dir: "left", approx: true,
      den: "A riverside park on the Yangtze at the foot of the five hills; the former port shoreline is now a waterfront green belt.",
      dzh: "五山脚下的长江滨江公园，昔日的港口岸线如今变成了亲水绿带。" },
    { ll: [32.0708, 120.9756], en: "Xingdong International Airport", zh: "南通兴东国际机场", g: "air", dir: "right",
      photo: "Facade, Terminal 3, Nantong Xingdong International Airport 20260619.jpg",
      den: "Opened in 1993 in Tongzhou, about 10 km from the city center and roughly 100 km from Shanghai Hongqiao.",
      dzh: "1993 年通航，位于通州区，距市区约 10 公里，距上海虹桥约 100 公里。" },
    { ll: [32.0035, 120.7135], en: "Shanghai–Suzhou–Nantong Bridge (2020)", zh: "沪苏通长江公铁大桥", g: "bridge", dir: "left",
      photo: "Husutong Yangtze River Bridge1.JPG",
      den: "The world's first rail-and-road cable-stayed bridge with a main span over 1 km.",
      dzh: "世界首座主跨超千米的公铁两用斜拉桥。" },
    { ll: [31.7894, 121.0022], en: "Sutong Bridge (2008)", zh: "苏通长江大桥", g: "bridge", dir: "right",
      photo: "Sutong Yangtze River Bridge.JPG",
      den: "Opened in 2008 with a 1,088 m main span.",
      dzh: "2008 年通车，主跨 1088 米。" },
  ];

  const commonsImg = (f) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f.replace(/ /g, "_")) + "?width=640";
  const commonsPage = (f) => "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(f.replace(/ /g, "_"));

  const VIEWS = {
    city: { center: [32.17, 121.08], zoom: 9, fit: true, focus: null, groups: ["bridge", "air"] },
    river: { center: [31.93, 120.9], zoom: 10, focus: null, groups: ["bridge", "air"] },
    chongchuan: { center: [31.985, 120.905], zoom: 11, focus: "崇川区", groups: ["old", "tangzha", "new", "lang"] },
    oldtown: { center: [32.0185, 120.8625], zoom: 15, focus: "崇川区", groups: ["old"] },
    tangzha: { center: [32.048, 120.832], zoom: 13, focus: "崇川区", groups: ["tangzha", "old"] },
    newtown: { center: [31.974, 120.912], zoom: 13, focus: "崇川区", groups: ["new"] },
    langshan: { center: [31.9595, 120.882], zoom: 13.5, focus: "崇川区", groups: ["lang"] },
    beyond: { center: [32.17, 121.08], zoom: 9, fit: true, focus: null, groups: ["bridge", "air"] },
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
  function popupHtml(p) {
    const zh = lang() === "zh";
    const img = p.photo
      ? `<a class="nt-pop-img" href="${commonsPage(p.photo)}" target="_blank" rel="noopener"><img src="${commonsImg(p.photo)}" alt="${p.en}" loading="lazy" onerror="this.closest('a').style.display='none'"></a>`
      : "";
    const credit = p.photo
      ? `<div class="nt-pop-credit">${zh ? "图片" : "Photo"}: <a href="${commonsPage(p.photo)}" target="_blank" rel="noopener">Wikimedia Commons</a>${zh ? "（作者与授权见原页面）" : " (see page for author &amp; license)"}</div>`
      : "";
    const approx = p.approx ? `<div class="nt-pop-approx">${zh ? "标点为大致位置" : "Pin location is approximate"}</div>` : "";
    return `${img}<div class="nt-pop-body"><b>${zh ? p.zh : p.en}</b><span class="nt-pop-sub">${zh ? p.en : p.zh}</span><p>${zh ? p.dzh : p.den}</p>${approx}${credit}</div>`;
  }

  function drawPlaces() {
    placeLayer.clearLayers();
    const v = VIEWS[current];
    const zh = lang() === "zh";
    PLACES.filter((p) => v.groups.includes(p.g)).forEach((p) => {
      const m = L.circleMarker(p.ll, {
        radius: p.g === "bridge" ? 6 : 7,
        color: "#ffffff",
        weight: 2,
        fillColor: p.photo ? "#f59e0b" : "#fbbf24",
        fillOpacity: 1,
        className: "nt-pin",
      });
      const cam = p.photo ? ' <i class="fa-solid fa-camera"></i>' : "";
      const label = zh
        ? `<b>${p.zh}${cam}</b><span>${p.en}${p.approx ? " · 大致位置" : ""}</span>`
        : `<b>${p.en}${cam}</b><span>${p.zh}${p.approx ? " · approx." : ""}</span>`;
      const off = { left: [-8, 0], right: [8, 0], top: [0, -8], bottom: [0, 8] }[p.dir || "right"];
      m.bindTooltip(label, { permanent: true, direction: p.dir || "right", offset: off, className: "nt-label", opacity: 1, interactive: true });
      m.bindPopup(popupHtml(p), { className: "nt-pop", maxWidth: 300, minWidth: 240, autoPanPadding: [20, 60] });
      m.addTo(placeLayer);
      setTimeout(() => {
        const t = m.getTooltip && m.getTooltip();
        const el = t && t.getElement && t.getElement();
        if (el && !el.dataset.ntClick) {
          el.dataset.ntClick = "1";
          el.addEventListener("click", (e) => { e.stopPropagation(); m.openPopup(); });
        }
      }, 0);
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
