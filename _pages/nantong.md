---
layout: page
permalink: /nantong/
title: Nantong 南通
description: My hometown, where the Yangtze River meets the Yellow Sea.
nav: false
---

<link rel="stylesheet" href="{{ '/assets/libs-leaflet/leaflet.css' | relative_url }}">

<div class="nt" id="nt-root" data-lang="en">

<script>
  (function () {
    var lang = null;
    try { lang = localStorage.getItem("nt-lang"); } catch (e) {}
    if (!lang) lang = (navigator.language || "").toLowerCase().indexOf("zh") === 0 ? "zh" : "en";
    document.getElementById("nt-root").setAttribute("data-lang", lang);
  })();
</script>

<div class="nt-topbar">
  <a class="nt-back" href="{{ '/fun/' | relative_url }}"><i class="fa-solid fa-arrow-left"></i> fun</a>
  <button type="button" class="nt-lang-toggle" aria-label="Switch language / 切换语言">
    <span class="l-en">中文</span><span class="l-zh">English</span>
  </button>
</div>

<section class="nt-hero">
  <p class="nt-kicker"><span class="l-en">My hometown</span><span class="l-zh">我的家乡</span></p>
  <h2 class="nt-title"><span class="l-en">Nantong <small>南通</small></span><span class="l-zh">南通 <small>Nantong</small></span></h2>
  <p class="nt-lead l-en">I was born in Nantong, a city on the north bank of the Yangtze River just before it reaches the sea. Water surrounds it on three sides, so on a map it looks like a peninsula. Scroll down and the map will take you from the whole city into Chongchuan, the district at its heart, and through the old town, the new town, and the places I'd show a friend.</p>
  <p class="nt-lead l-zh">我出生在南通。它位于长江北岸、长江入海口之前，三面环水，在地图上看像一个半岛。往下滚动，地图会带你从南通全市一路走进它的中心城区崇川，再走过老城区、新城区，以及那些我想带朋友去看的地方。</p>
  <div class="nt-stats">
    <div><strong>7.73M</strong><span class="l-en">residents (2020 census)</span><span class="l-zh">常住人口（2020 年人口普查）</span></div>
    <div><strong>8,001 km²</strong><span class="l-en">land area</span><span class="l-zh">陆域面积</span></div>
    <div><strong>7</strong><span class="l-en">county-level divisions</span><span class="l-zh">个县级行政区</span></div>
    <div><strong>425 km</strong><span class="l-en">of river and sea shoreline</span><span class="l-zh">江岸线与海岸线</span></div>
  </div>
</section>

<div class="nt-story">
  <div class="nt-sticky">
    <div class="nt-chips">
      <button type="button" class="nt-chip active" data-view="city"><span class="l-en">Whole city</span><span class="l-zh">全市</span></button>
      <button type="button" class="nt-chip" data-view="chongchuan"><span class="l-en">Chongchuan</span><span class="l-zh">崇川</span></button>
      <button type="button" class="nt-chip" data-view="oldtown"><span class="l-en">Old town</span><span class="l-zh">老城区</span></button>
      <button type="button" class="nt-chip" data-view="tangzha"><span class="l-en">Tangzha</span><span class="l-zh">唐闸</span></button>
      <button type="button" class="nt-chip" data-view="newtown"><span class="l-en">New town</span><span class="l-zh">新城区</span></button>
      <button type="button" class="nt-chip" data-view="langshan"><span class="l-en">Langshan</span><span class="l-zh">狼山</span></button>
      <button type="button" class="nt-chip nt-lang-toggle nt-lang-mini" aria-label="Switch language / 切换语言"><span class="l-en">中文</span><span class="l-zh">EN</span></button>
    </div>
    <div id="nt-map" class="nt-map" data-geo="{{ '/assets/json/maps/nantong.json' | relative_url }}"></div>
    <p class="nt-hint">
      <i class="fa-solid fa-satellite"></i>
      <span class="l-en">Satellite view · click a pin (📷 = photo) · hover or tap a district · drag to pan, + / − to zoom</span>
      <span class="l-zh">卫星影像 · 点击标点查看介绍（📷 有照片）· 悬停或点按区县 · 拖动平移，+ / − 缩放</span>
    </p>
  </div>

  <div class="nt-steps">

    <article class="nt-step is-active" data-view="city">
      <span class="nt-step-num">01</span>
      <div class="l-en">
        <h3>The whole city</h3>
        <p>Greater Nantong is made up of seven county-level divisions: three districts (<b>Chongchuan</b>, <b>Tongzhou</b>, <b>Haimen</b>), three county-level cities (<b>Rugao</b>, <b>Qidong</b>, <b>Hai'an</b>) and one county (<b>Rudong</b>).</p>
        <p>Taizhou lies to the west and Yancheng to the north. The Yellow Sea runs along the north and east, and the Yangtze River along the south. Highlighted in color is <b>Chongchuan</b>, the urban core where I'm from.</p>
      </div>
      <div class="l-zh">
        <h3>南通全市</h3>
        <p>南通下辖七个县级行政区：三个区（<b>崇川</b>、<b>通州</b>、<b>海门</b>）、三个县级市（<b>如皋</b>、<b>启东</b>、<b>海安</b>）和一个县（<b>如东</b>）。</p>
        <p>南通西邻泰州，北接盐城，北面和东面是黄海，南面是长江。彩色高亮的是<b>崇川区</b>，南通的主城区，也是我的家。</p>
      </div>
    </article>

    <article class="nt-step" data-view="river">
      <span class="nt-step-num">02</span>
      <div class="l-en">
        <h3>Where the river meets the sea</h3>
        <p>Nantong has <b>219 km</b> of Yangtze riverbank and <b>206 km</b> of coastline. For most of its history, crossing to Suzhou or Shanghai meant taking a ferry.</p>
        <p>Bridges changed that. The <b>Sutong Bridge</b> opened in 2008 with a 1,088 m main span. In 2020 the <b>Shanghai–Suzhou–Nantong Yangtze River Bridge</b> followed. It is the world's first rail-and-road cable-stayed bridge with a main span over 1 km, and it brought high-speed rail across the river.</p>
      </div>
      <div class="l-zh">
        <h3>江海交汇处</h3>
        <p>南通有 <b>219 公里</b>长江岸线和 <b>206 公里</b>海岸线。在很长的时间里，从南通去苏州、上海都要坐轮渡过江。</p>
        <p>大桥改变了这一切。<b>苏通长江大桥</b> 2008 年通车，主跨 1088 米。2020 年，<b>沪苏通长江公铁大桥</b>通车，它是世界上首座主跨超千米的公铁两用斜拉桥，也让高铁跨过了长江。</p>
      </div>
    </article>

    <article class="nt-step" data-view="chongchuan">
      <span class="nt-step-num">03</span>
      <div class="l-en">
        <h3>Chongchuan 崇川区, the heart of the city</h3>
        <p>Chongchuan is where the city government sits and where most of Nantong's history happened. Its current shape is recent: in <b>July 2020</b> the old Chongchuan and Gangzha districts were merged into a new Chongchuan District. In the same reform, Haimen changed from a county-level city into a district.</p>
        <p>The district runs from the old industrial town of Tangzha in the northwest, through the moated old town, to the new CBD in the east and the hills of Langshan by the river.</p>
      </div>
      <div class="l-zh">
        <h3>崇川区：城市的心脏</h3>
        <p>崇川是市政府所在地，南通的大部分历史也发生在这里。它现在的边界其实很新：<b>2020 年 7 月</b>，原崇川区和港闸区合并，设立新的崇川区。在同一次调整中，海门也由县级市改为区。</p>
        <p>从西北的唐闸老工业镇，到濠河环绕的老城，再到东边的新城 CBD 和江边的狼山，都在崇川境内。</p>
      </div>
    </article>

    <article class="nt-step" data-view="oldtown">
      <span class="nt-step-num">04</span>
      <div class="l-en">
        <h3>The old town and the Hao River 濠河</h3>
        <p>The old town sits inside the <b>Hao River</b>, the city's ancient moat. Records say it has existed since the walls went up in <b>958</b>. It is about 10 km around and shaped like an upside-down gourd, which is why locals call it the city's <i>"emerald necklace."</i> It is one of only four ancient city moats left in China, and it became a national 5A scenic area in 2012.</p>
        <ul class="nt-list">
          <li><b>Nantong Museum 南通博物苑</b>: founded by Zhang Jian in <b>1905</b> as China's first public museum, set in a garden beside the moat.</li>
          <li><b>Bell Tower 钟楼</b>: a western-style tower built in the 1910s in front of the Yuan-dynasty watchtower. Its clock was made by J B Joyce &amp; Co in England.</li>
          <li><b>Tianning Temple 天宁寺</b>: first built in <b>863</b>, the oldest temple in the city.</li>
          <li><b>Nantong High School 南通中学</b>: founded by Zhang Jian in <b>1909</b> as the city's first modern secondary school, still one of Jiangsu's best-known high schools.</li>
          <li><b>Nan Dajie 南大街</b>: the main shopping street, running south from the Bell Tower, still the busiest in the city.</li>
          <li><b>Sijie 寺街 and Xinanying 西南营</b>: lanes of old houses that people still live in.</li>
        </ul>
        <p class="nt-note">On the satellite view you can see the moat curling around the old town. The Bell Tower and Nan Dajie pins are approximate.</p>
      </div>
      <div class="l-zh">
        <h3>老城区与濠河</h3>
        <p>南通老城被<b>濠河</b>环抱。濠河是古护城河，史载后周显德五年（<b>958 年</b>）“筑城即有河”。它周长约 10 公里，形似倒置的葫芦，被称为南通的<i>“翡翠项链”</i>。它是国内仅存的四条古护城河之一，2012 年被评为国家 5A 级景区。</p>
        <ul class="nt-list">
          <li><b>南通博物苑</b>：<b>1905 年</b>由张謇创办，是中国第一座公共博物馆，园馆一体，就在濠河边。</li>
          <li><b>钟楼</b>：建于 1910 年代的西式钟楼，立在元代谯楼之前，机械钟由英国 J B Joyce 公司制造。</li>
          <li><b>天宁寺</b>：始建于 <b>863 年</b>，是城里最古老的寺庙。</li>
          <li><b>南通中学</b>：<b>1909 年</b>由张謇创办，是南通第一所新式中学，至今仍是江苏知名的高中。</li>
          <li><b>南大街</b>：从钟楼往南的老城主街，至今仍是南通最繁华的商业街。</li>
          <li><b>寺街和西南营</b>：至今仍有人居住的老街巷。</li>
        </ul>
        <p class="nt-note">在卫星图上能看到濠河绕着老城一圈。钟楼和南大街的标点为大致位置。</p>
      </div>
    </article>

    <article class="nt-step" data-view="tangzha">
      <span class="nt-step-num">05</span>
      <div class="l-en">
        <h3>Tangzha 唐闸, where modern Nantong began</h3>
        <p>In <b>1895</b> the Qing-dynasty top scholar Zhang Jian founded the <b>Dasheng Cotton Mill</b> on the canal at Tangzha. Flour, oil, soap and iron works soon grew up around it, along with schools. Architect Wu Liangyong called Tangzha the <i>"first town of China's modern industrial heritage."</i> The mill's clock tower still rings on the hour.</p>
        <p>Wu also called Nantong as a whole <b>"China's first modern city"</b>. His reason: it was the first city that Chinese people planned, built and ran in a comprehensive way on their own ideas, rather than one that grew out of a foreign concession or treaty port.</p>
      </div>
      <div class="l-zh">
        <h3>唐闸：近代南通从这里开始</h3>
        <p><b>1895 年</b>，清末状元张謇在唐闸的运河边创办<b>大生纱厂</b>。随后，面粉、榨油、制皂、冶铁等实业和各类学校陆续在这里兴起。两院院士吴良镛称唐闸为<i>“中国近代工业遗存第一镇”</i>。大生纱厂的钟楼至今仍然整点报时。</p>
        <p>吴良镛还称南通为<b>“中国近代第一城”</b>。在他看来，南通不同于在租界或商埠中发展起来的城市，是中国人基于自己的理念，较为全面地规划、建设和经营的第一座城市。</p>
      </div>
    </article>

    <article class="nt-step" data-view="newtown">
      <span class="nt-step-num">06</span>
      <div class="l-en">
        <h3>The new town 新城区</h3>
        <p>East of the old town, the city has grown a new center. The <b>municipal government</b> and the CBD sit along Century Avenue (世纪大道).</p>
        <p>About 2 km further east is the <b>Central Innovation Zone</b>, a 17 km² district built around the gourd-shaped <b>Zilang Lake 紫琅湖</b>, whose shape echoes the old moat. On its shore stand the <b>Nantong Grand Theatre</b>, designed by Paul Andreu with five halls shaped like flower petals, and the Nantong Art Museum.</p>
        <p>Just south of the CBD are the <b>Nantong Library</b>, the <b>Sports &amp; Exhibition Center</b> (the "Southern Bird's Nest", opened in 2006 with China's first giant retractable stadium roof) and the main campus of <b>Nantong University</b>, all along Metro Line 1.</p>
        <p class="nt-note">The Grand Theatre, library, stadium and university pins are approximate; Zilang Lake is the water just west of the theatre.</p>
      </div>
      <div class="l-zh">
        <h3>新城区</h3>
        <p>老城以东，南通长出了一个新的中心。<b>市政府</b>和中央商务区沿世纪大道分布。</p>
        <p>再往东约 2 公里是<b>中央创新区</b>，规划面积约 17 平方公里，围绕形似葫芦的<b>紫琅湖</b>而建，湖的形状正是在呼应老城的濠河。湖畔有保罗·安德鲁设计的<b>南通大剧院</b>（五个演出厅像五片花瓣）和南通美术馆。</p>
        <p>CBD 南边还有<b>南通市图书馆</b>、<b>体育会展中心</b>（“南鸟巢”，2006 年建成，国内首座巨型活动开启式屋盖体育场）和<b>南通大学</b>啬园主校区，都在地铁 1 号线沿线。</p>
        <p class="nt-note">大剧院、图书馆、体育会展中心和南通大学的标点为大致位置，紫琅湖就在大剧院西侧。</p>
      </div>
    </article>

    <article class="nt-step" data-view="langshan">
      <span class="nt-step-num">07</span>
      <div class="l-en">
        <h3>Langshan 狼山, the five hills</h3>
        <p>On the riverbank south of the city rise five small hills: Langshan, Junshan, Jianshan, Ma'anshan and Huangnishan. Langshan, at about <b>107 m</b>, is the tallest. On its summit is <b>Guangjiao Temple</b>, founded in <b>669</b>. It's a short climb with a wide view of the Yangtze.</p>
        <p>The five hills are now a national forest park. Locals also call Nantong <b>紫琅 (Zilang)</b>, an old name that comes from Langshan.</p>
        <p>West of the hills, <b>Binjiang Park 滨江公园</b> runs along the river. What used to be port and industrial shoreline is now a waterfront green belt for walking, cycling and watching the Yangtze.</p>
        <p>At the foot of Junshan is the <b>Nantong Botanical Garden 南通植物园</b>.</p>
        <p class="nt-note">The Binjiang Park and Botanical Garden pins are approximate.</p>
      </div>
      <div class="l-zh">
        <h3>狼山：江边五山</h3>
        <p>城南长江边有五座小山：狼山、军山、剑山、马鞍山和黄泥山。狼山最高，约 <b>107 米</b>，山顶的<b>广教寺</b>始建于 <b>669 年</b>。爬上去不费什么力气，却能俯瞰开阔的长江。</p>
        <p>五山如今是国家森林公园。南通的别称<b>“紫琅”</b>，也来自狼山。</p>
        <p>五山西侧沿江是<b>滨江公园</b>。昔日的港口和工业岸线，如今变成了可以散步、骑行、看长江的亲水绿带。</p>
        <p>军山脚下还有<b>南通植物园</b>。</p>
        <p class="nt-note">滨江公园和植物园的标点为大致位置。</p>
      </div>
    </article>

    <article class="nt-step" data-view="beyond">
      <span class="nt-step-num">08</span>
      <div class="l-en">
        <h3>Beyond the core</h3>
        <p>Every part of Nantong has its own character. Hover or tap any district on the map, or look through the cards below.</p>
        <p>Flying in? <b>Xingdong International Airport 南通兴东国际机场</b> is in Tongzhou, about 10 km from the city center and roughly 100 km from Shanghai Hongqiao.</p>
      </div>
      <div class="l-zh">
        <h3>主城之外</h3>
        <p>南通的每个区县都有自己的样子。在地图上悬停或点按任意区县，或者看看下面的卡片。</p>
        <p>坐飞机来的话，<b>南通兴东国际机场</b>在通州区，距市区约 10 公里，距上海虹桥约 100 公里。</p>
      </div>
    </article>

  </div>
</div>

<section class="nt-districts">
  <h3><span class="l-en">The seven divisions</span><span class="l-zh">七个县级行政区</span></h3>
  <div class="nt-cards">
    <div class="nt-card is-home" id="nt-d-chongchuan">
      <strong class="l-en">Chongchuan <span>崇川区</span></strong><strong class="l-zh">崇川区 <span>Chongchuan</span></strong>
      <em class="l-en">District · my home</em><em class="l-zh">区 · 我的家</em>
      <p class="l-en">The urban core: the old town, the moat, Tangzha, the new CBD and Langshan.</p>
      <p class="l-zh">主城区：老城、濠河、唐闸、新城 CBD 和狼山都在这里。</p>
    </div>
    <div class="nt-card" id="nt-d-tongzhou">
      <strong class="l-en">Tongzhou <span>通州区</span></strong><strong class="l-zh">通州区 <span>Tongzhou</span></strong>
      <em class="l-en">District</em><em class="l-zh">区</em>
      <p class="l-en">Wraps around the core to the north and east. The north end of the Shanghai–Suzhou–Nantong bridge lands here.</p>
      <p class="l-zh">环绕主城的北面和东面，沪苏通长江公铁大桥的北岸就在这里。</p>
    </div>
    <div class="nt-card" id="nt-d-haimen">
      <strong class="l-en">Haimen <span>海门区</span></strong><strong class="l-zh">海门区 <span>Haimen</span></strong>
      <em class="l-en">District since 2020</em><em class="l-zh">2020 年设区</em>
      <p class="l-en">Zhang Jian's hometown of Changle, where he founded the Yisheng winery in 1894.</p>
      <p class="l-zh">张謇的家乡常乐镇在这里，他 1894 年在此创办颐生酒厂。</p>
    </div>
    <div class="nt-card" id="nt-d-qidong">
      <strong class="l-en">Qidong <span>启东市</span></strong><strong class="l-zh">启东市 <span>Qidong</span></strong>
      <em class="l-en">County-level city</em><em class="l-zh">县级市</em>
      <p class="l-en">The eastern tip. At Yuantuojiao the Yangtze flows into the sea, and Jiangsu sees its first sunrise.</p>
      <p class="l-zh">南通最东端。长江在圆陀角汇入大海，这里也是江苏最早看到日出的地方。</p>
    </div>
    <div class="nt-card" id="nt-d-rudong">
      <strong class="l-en">Rudong <span>如东县</span></strong><strong class="l-zh">如东县 <span>Rudong</span></strong>
      <em class="l-en">County</em><em class="l-zh">县</em>
      <p class="l-en">A long stretch of Yellow Sea coastline on the city's north side.</p>
      <p class="l-zh">南通北部一段很长的黄海海岸线。</p>
    </div>
    <div class="nt-card" id="nt-d-rugao">
      <strong class="l-en">Rugao <span>如皋市</span></strong><strong class="l-zh">如皋市 <span>Rugao</span></strong>
      <em class="l-en">County-level city</em><em class="l-zh">县级市</em>
      <p class="l-en">Known for longevity, potted landscapes, and Shuihui Garden (水绘园).</p>
      <p class="l-zh">以长寿、盆景和水绘园闻名。</p>
    </div>
    <div class="nt-card" id="nt-d-haian">
      <strong class="l-en">Hai'an <span>海安市</span></strong><strong class="l-zh">海安市 <span>Hai'an</span></strong>
      <em class="l-en">County-level city</em><em class="l-zh">县级市</em>
      <p class="l-en">The western gateway, bordering Taizhou and Yancheng.</p>
      <p class="l-zh">南通的西大门，与泰州、盐城相邻。</p>
    </div>
  </div>
</section>

<section class="nt-sources">
  <h4><span class="l-en">Sources</span><span class="l-zh">资料来源</span></h4>
  <ul>
    <li>Nantong Municipal Government, <a href="https://govt.chinadaily.com.cn/s/202307/06/WS5c1a25ed498ee2f0291e4210/overview.html" target="_blank" rel="noopener">City overview</a> (area, shoreline, bridges)</li>
    <li>Jiangsu Bureau of Statistics, <a href="https://tj.jiangsu.gov.cn/2020pcnj/zk/html/fu0102.pdf" target="_blank" rel="noopener">7th National Census Bulletin No. 2</a> (population)</li>
    <li><a href="https://subsites.chinadaily.com.cn/nantong/2020-07/29/c_525387.htm" target="_blank" rel="noopener">Chongchuan and Haimen districts unveiled</a>, 2020 (district reform)</li>
    <li><a href="https://www.thepaper.cn/newsDetail_forward_1536230" target="_blank" rel="noopener">The Paper on the Hao River</a> and <a href="https://govt.chinadaily.com.cn/s/202102/01/WS6017bdc2498e7a02c6f633aa/nantong-museum.html" target="_blank" rel="noopener">Nantong Museum</a></li>
    <li><a href="https://www.news.cn/local/20240422/a15ee57ed75a4214913efc0cc52e1ec1/c.html" target="_blank" rel="noopener">Xinhua on Tangzha</a> and <a href="https://m.thepaper.cn/newsDetail_forward_13641032" target="_blank" rel="noopener">"China's first modern city"</a></li>
    <li><a href="https://regional.chinadaily.com.cn/nantong/2018-07/17/c_255881.htm" target="_blank" rel="noopener">Bell Tower</a>, <a href="https://zh.wikipedia.org/wiki/天宁寺_(南通)" target="_blank" rel="noopener">Tianning Temple</a>, <a href="https://en.wikipedia.org/wiki/Langshan_(Nantong)" target="_blank" rel="noopener">Langshan</a>, <a href="https://en.wikipedia.org/wiki/Guangjiao_Temple_(Nantong)" target="_blank" rel="noopener">Guangjiao Temple</a></li>
    <li><a href="http://m.banyuetan.org/dfgc/detail/20181129/1000200033136151543474751899422663_1.html" target="_blank" rel="noopener">Central Innovation Zone</a> and <a href="https://www.gooood.cn/en/nantong-grand-theatre-by-biad-paul-andreu-plus-project.htm" target="_blank" rel="noopener">Nantong Grand Theatre</a></li>
    <li>Satellite imagery: Esri World Imagery (Esri, Maxar, Earthstar Geographics).</li>
    <li>Photos: Wikimedia Commons contributors; each photo links to its page with author and license. <a href="https://en.wikipedia.org/wiki/Nantong_Middle_School_of_Jiangsu_Province" target="_blank" rel="noopener">Nantong High School</a> (location and founding).</li>
    <li>Boundaries: DataV.GeoAtlas via <a href="https://github.com/lyhmyd1211/GeoMapData_CN" target="_blank" rel="noopener">GeoMapData_CN</a>, merged to current divisions and converted to WGS-84.</li>
  </ul>
</section>

</div>

<script src="{{ '/assets/libs-leaflet/leaflet.js' | relative_url }}"></script>
<script src="{{ '/assets/js/nantong-map.js' | relative_url | bust_file_cache }}"></script>
