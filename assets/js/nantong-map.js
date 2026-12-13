/* Scroll-driven map story of Nantong for /nantong/.
   The map stays pinned while the story steps scroll past; each step flies the
   map to a new view (whole city -> Chongchuan -> old town -> ...). Districts
   are hoverable and clickable, and the chips above the map jump to a step. */
(function () {
  // ---------------- data ----------------
  const DISTRICTS = {
    崇川区: { en: "Chongchuan", type: "District", note: "The city core. Formed in July 2020 by merging the old Chongchuan and Gangzha districts.", home: true },
    通州区: { en: "Tongzhou", type: "District", note: "Wraps around the core to the north and east; the north end of the Shanghai–Suzhou–Nantong Yangtze bridge lands here." },
    海门区: { en: "Haimen", type: "District", note: "A county-level city until 2020. Zhang Jian's hometown of Changle is here." },
    启东市: { en: "Qidong", type: "County-level city", note: "The eastern tip, where the Yangtze River meets the sea at Yuantuojiao." },
    如东县: { en: "Rudong", type: "County", note: "A long stretch of Yellow Sea coastline on the city's north side." },
    如皋市: { en: "Rugao", type: "County-level city", note: "Famous for longevity and for Shuihui Garden (水绘园)." },
    海安市: { en: "Hai'an", type: "County-level city", note: "The western gateway, bordering Taizhou and Yancheng." },
  };

  // [lon, lat, name, zh, group, approximate?]
  const PLACES = [
    [120.8648, 32.0132, "Nantong Museum", "南通博物苑", "old", false],
    [120.861, 32.0195, "Bell Tower", "钟楼", "old", true],
    [120.8615, 32.0255, "Tianning Temple", "天宁寺", "old", true],
    [120.8763, 32.0105, "Textile Museum", "南通纺织博物馆", "old", false],
    [120.8102, 32.0635, "Dasheng Cotton Mill", "大生纱厂", "tangzha", true],
    [120.894, 31.981, "Municipal Government / CBD", "市政府 · 中央商务区", "new", false, "left"],
    [120.918, 31.985, "Zilang Lake & Grand Theatre", "紫琅湖 · 南通大剧院", "new", true, "bottom"],
    [120.8954, 31.9547, "Langshan & Guangjiao Temple", "狼山 · 广教寺", "lang", false],
    [120.7135, 32.0035, "Shanghai–Suzhou–Nantong Bridge (2020)", "沪苏通长江公铁大桥", "bridge", false],
    [121.0022, 31.7894, "Sutong Bridge (2008)", "苏通长江大桥", "bridge", false],
  ];

  // Approximate ring of the old town inside the Hao River (illustrative, not surveyed).
  const OLD_TOWN = { c: [120.862, 32.019], rx: 0.0125, ry: 0.0105 };

  const VIEWS = {
    city: { center: [121.08, 32.17], zoom: 1.0, focus: null, groups: ["bridge"] },
    river: { center: [120.9, 31.9], zoom: 2.2, focus: null, groups: ["bridge"] },
    chongchuan: { center: [120.905, 31.975], zoom: 3.6, focus: "崇川区", groups: ["old", "tangzha", "new", "lang"] },
    oldtown: { center: [120.865, 32.0175], zoom: 24, focus: "崇川区", groups: ["old"], ring: true },
    tangzha: { center: [120.83, 32.045], zoom: 11, focus: "崇川区", groups: ["tangzha", "old"], ring: true },
    newtown: { center: [120.893, 31.995], zoom: 10, focus: "崇川区", groups: ["new", "old"], ring: true },
    langshan: { center: [120.89, 31.968], zoom: 10, focus: "崇川区", groups: ["lang", "new"] },
    beyond: { center: [121.08, 32.17], zoom: 1.0, focus: null, groups: ["bridge"], allLabels: true },
  };

  // ---------------- helpers ----------------
  const isDark = () => document.documentElement.getAttribute("data-theme") === "dark";
  const css = (n, f) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || f;

  function palette() {
    const theme = css("--global-theme-color", "#b509ac");
    return isDark()
      ? { land: "#2f3542", border: "#5b6478", dim: "#252a33", focus: theme, home: theme, text: "#e5e7eb", sub: "#9ca3af", pin: "#fbbf24", ring: "#60a5fa", water: "#13202f" }
      : { land: "#ece7dc", border: "#ffffff", dim: "#f3f0ea", focus: theme, home: theme, text: "#1f2937", sub: "#6b7280", pin: "#f59e0b", ring: "#2563eb", water: "#dbeafe" };
  }

  function ringCoords() {
    const pts = [];
    for (let i = 0; i <= 72; i++) {
      const t = (i / 72) * Math.PI * 2;
      // slightly pinched to hint at the gourd shape of the moat
      const k = 1 - 0.12 * Math.cos(2 * t);
      pts.push([OLD_TOWN.c[0] + OLD_TOWN.rx * Math.cos(t) * k, OLD_TOWN.c[1] + OLD_TOWN.ry * Math.sin(t)]);
    }
    return pts;
  }

  let chart, current = "city", viewState = { center: VIEWS.city.center.slice(), zoom: VIEWS.city.zoom }, anim = null;

  function option(key) {
    const v = VIEWS[key];
    const p = palette();
    const regions = Object.keys(DISTRICTS).map((name) => {
      const d = DISTRICTS[name];
      const isFocus = v.focus ? name === v.focus : d.home;
      const dimmed = v.focus && name !== v.focus;
      return {
        name,
        itemStyle: v.focus
          ? {
              areaColor: name === v.focus ? p.land : p.dim,
              borderColor: name === v.focus ? p.focus : p.border,
              borderWidth: name === v.focus ? 2.5 : 1,
              opacity: name === v.focus ? 1 : 0.7,
            }
          : {
              areaColor: isFocus ? p.focus : p.land,
              opacity: isFocus ? 0.85 : 1,
              borderColor: p.border,
              borderWidth: isFocus ? 2 : 1,
            },
        label: {
          show: !v.focus || name === v.focus ? (v.focus ? v.zoom < 6 : true) : false,
          formatter: () => `${d.en}\n{zh|${name}}`,
          color: isFocus && !v.focus ? "#fff" : p.text,
          fontWeight: 600,
          fontSize: 12,
          lineHeight: 15,
          rich: { zh: { fontSize: 10, color: isFocus && !v.focus ? "rgba(255,255,255,.85)" : p.sub } },
        },
      };
    });
    const pins = PLACES.filter((pl) => v.groups.includes(pl[4]));
    const tipFormatter = (x) => {
      if (x.componentType === "geo" || x.seriesType === "map") {
        const d = DISTRICTS[x.name];
        if (!d) return "";
        return `<b>${d.en}</b> ${x.name}<br><span style="opacity:.7">${d.type}</span><br><span style="display:inline-block;max-width:220px;white-space:normal">${d.note}</span>`;
      }
      if (x.seriesName === "places") {
        const pl = x.data.pl;
        return `<b>${pl[2]}</b><br>${pl[3]}${pl[5] ? '<br><span style="opacity:.6">approximate location</span>' : ""}`;
      }
      return "";
    };
    return {
      backgroundColor: "transparent",
      animationDurationUpdate: 300,
      tooltip: {
        trigger: "item",
        confine: true,
        backgroundColor: isDark() ? "#1f2430" : "#fff",
        borderColor: isDark() ? "#3a4252" : "#e5e7eb",
        textStyle: { color: p.text },
        formatter: tipFormatter,
      },
      geo: {
        map: "nantong",
        tooltip: { show: true, formatter: tipFormatter },
        roam: true,
        center: viewState.center,
        zoom: viewState.zoom,
        scaleLimit: { min: 0.8, max: 40 },
        aspectScale: 0.85,
        layoutCenter: ["50%", "50%"],
        layoutSize: "95%",
        selectedMode: false,
        itemStyle: { areaColor: p.land, borderColor: p.border, borderWidth: 1 },
        emphasis: { itemStyle: { areaColor: p.focus, opacity: 0.55 }, label: { show: true, color: p.text } },
        label: { show: false },
        regions,
      },
      series: [
        {
          name: "oldtownFill",
          type: "custom",
          coordinateSystem: "geo",
          silent: true,
          data: v.ring ? [0] : [],
          renderItem: (params, api) => ({
            type: "polygon",
            shape: { points: ringCoords().map((c) => api.coord(c)) },
            style: { fill: isDark() ? "rgba(96,165,250,0.16)" : "rgba(37,99,235,0.10)" },
          }),
          zlevel: 1,
        },
        {
          name: "oldtown",
          type: "lines",
          coordinateSystem: "geo",
          polyline: true,
          silent: true,
          data: v.ring ? [{ coords: ringCoords() }] : [],
          lineStyle: { color: p.ring, width: 2.5, type: "dashed", opacity: 0.9 },
          zlevel: 1,
        },
        {
          name: "places",
          type: "effectScatter",
          coordinateSystem: "geo",
          data: pins.map((pl) => ({ value: [pl[0], pl[1]], pl, label: pl[6] ? { position: pl[6] } : undefined })),
          symbolSize: (val, params) => (params.data.pl[4] === "bridge" ? 9 : 11),
          rippleEffect: { scale: 3, brushType: "stroke" },
          itemStyle: { color: p.pin, borderColor: "#fff", borderWidth: 1.5 },
          label: {
            show: true,
            position: "right",
            formatter: (x) => `${x.data.pl[2]}\n{zh|${x.data.pl[3]}}`,
            color: p.text,
            fontSize: 11,
            fontWeight: 600,
            lineHeight: 14,
            textBorderColor: isDark() ? "#111827" : "#fff",
            textBorderWidth: 3,
            rich: { zh: { fontSize: 10, color: p.sub, textBorderColor: isDark() ? "#111827" : "#fff", textBorderWidth: 3 } },
          },
          labelLayout: { hideOverlap: true },
          zlevel: 2,
        },
      ],
    };
  }

  function ease(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function flyTo(key) {
    if (!chart || !VIEWS[key]) return;
    current = key;
    const target = VIEWS[key];
    // Read where the user may have dragged or zoomed to.
    try {
      const g = chart.getOption().geo[0];
      if (g.center) viewState.center = g.center.slice();
      if (g.zoom) viewState.zoom = g.zoom;
    } catch (e) {}
    const from = { center: viewState.center.slice(), zoom: viewState.zoom };
    chart.setOption(option(key), { replaceMerge: ["series"] });
    if (anim) cancelAnimationFrame(anim);
    const t0 = performance.now(), dur = 1100;
    const lz0 = Math.log(from.zoom), lz1 = Math.log(target.zoom);
    function frame(now) {
      const t = Math.min(1, (now - t0) / dur), e = ease(t);
      viewState.center = [from.center[0] + (target.center[0] - from.center[0]) * e, from.center[1] + (target.center[1] - from.center[1]) * e];
      viewState.zoom = Math.exp(lz0 + (lz1 - lz0) * e);
      chart.setOption({ geo: { center: viewState.center, zoom: viewState.zoom } }, { lazyUpdate: true, silent: true });
      if (t < 1) anim = requestAnimationFrame(frame);
    }
    anim = requestAnimationFrame(frame);
    document.querySelectorAll(".nt-chip").forEach((b) => b.classList.toggle("active", b.dataset.view === key));
    document.querySelectorAll(".nt-step").forEach((s) => s.classList.toggle("is-active", s.dataset.view === key));
  }

  function setupScroll() {
    const steps = Array.from(document.querySelectorAll(".nt-step"));
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible && visible.target.dataset.view !== current) flyTo(visible.target.dataset.view);
      },
      { rootMargin: window.innerWidth < 992 ? "-72% 0px -18% 0px" : "-45% 0px -45% 0px", threshold: [0, 0.01] }
    );
    steps.forEach((s) => io.observe(s));

    document.querySelectorAll(".nt-chip").forEach((b) =>
      b.addEventListener("click", () => {
        const step = document.querySelector(`.nt-step[data-view="${b.dataset.view}"]`);
        if (step) step.scrollIntoView({ behavior: "smooth", block: "center" });
        flyTo(b.dataset.view);
      })
    );
  }

  function setupClicks() {
    chart.on("click", (x) => {
      if (x.componentType === "geo" && x.name === "崇川区" && current !== "chongchuan" && VIEWS[current].focus !== "崇川区") {
        const step = document.querySelector('.nt-step[data-view="chongchuan"]');
        if (step) step.scrollIntoView({ behavior: "smooth", block: "center" });
        flyTo("chongchuan");
      } else if (x.componentType === "geo" && DISTRICTS[x.name]) {
        const card = document.getElementById("nt-d-" + DISTRICTS[x.name].en.toLowerCase().replace(/[^a-z]/g, ""));
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.add("flash");
          setTimeout(() => card.classList.remove("flash"), 1400);
        }
      }
    });
  }

  function init() {
    const el = document.getElementById("nt-map");
    if (!el || typeof echarts === "undefined") return;
    fetch(el.dataset.geo)
      .then((r) => r.json())
      .then((geo) => {
        echarts.registerMap("nantong", geo);
        chart = echarts.init(el);
        chart.setOption(option("city"));
        setupScroll();
        setupClicks();
        window.addEventListener("resize", () => chart.resize());
        new MutationObserver(() => chart.setOption(option(current), { replaceMerge: ["series"] })).observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["data-theme"],
        });
      })
      .catch((e) => {
        console.error(e);
        el.innerHTML = '<p class="nt-error">The map could not load. Try refreshing the page.</p>';
      });
  }

  if (document.readyState === "complete") init();
  else window.addEventListener("load", init);
})();
