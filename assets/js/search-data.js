// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Products I&#39;ve shipped, research systems I&#39;ve built, and the coursework that got me here.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-resume",
          title: "resume",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Courses I&#39;ve supported as a teaching assistant.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "Technical write-ups on AI, spatial computing, and the products I find interesting.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-fun",
          title: "fun",
          description: "The non-research side of me. Where I&#39;ve been, and what I do when I&#39;m not training models.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/fun/";
          },
        },{id: "post-the-ai-behind-pico-space-pro-a-technical-deep-dive",
        
          title: "The AI Behind PICO Space Pro: A Technical Deep Dive",
        
        description: "Exploring the intersection of computer vision, spatial computing, multimodal AI, and generative media.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/ai-behind-pico-space-pro/";
          
        },
      },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-co-founded-dku-finance-club",
        
          title: "Co-founded DKU Finance Club",
        
        description: "Co-founded the DKU Finance Club, establishing a platform for students interested in finance and economics.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/dku-finance-club/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-earth-hour-event-with-wwf",
        
          title: "Earth Hour Event with WWF",
        
        description: "Participated in the Earth Hour event organized by WWF, performing as a member of the DKU Chorus in Kunshan, China.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/earth-hour/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-covid-19-recovery",
        
          title: "COVID-19 Recovery",
        
        description: "Recovered from COVID-19.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/covid-recovery/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-dku-chorus-first-semester-concert",
        
          title: "DKU Chorus First Semester Concert",
        
        description: "Performed in the DKU Chorus first semester concert as a tenor.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/dku-chorus-concert/";
          
        },
      },{id: "post-nike-u-corp-project-presentation",
        
          title: "Nike U-Corp Project Presentation",
        
        description: "Presented research findings for a university-corporation collaboration project with Nike, investigating and enhancing the sports experience of young Chinese female adults.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/nike-presentation/";
          
        },
      },{id: "post-started-at-duke-kunshan-university",
        
          title: "Started at Duke Kunshan University",
        
        description: "Began my undergraduate studies at Duke Kunshan University as part of the Duke–Duke Kunshan dual-degree program.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/started-dku/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-annu-find-care-in-india",
          title: 'Annu – Find Care in India',
          description: "Ask in English, Hindi, or Hinglish and get nearby hospitals ranked by real evidence that they offer the care you need, with the source quotes behind every pick.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/annu/";
            },},{id: "projects-arguard-circuit-breaker-defense-for-ar-models",
          title: 'ARGuard – Circuit-Breaker Defense for AR Models',
          description: "A circuit-breaker-powered safety framework for Infinity AR models, combining harmfulness probing, red-team prompt generation, and gated image synthesis.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/arguard/";
            },},{id: "projects-cnn-for-scene-classification",
          title: 'CNN for Scene Classification',
          description: "Comprehensive CNN implementation for scene classification using ResNet-50 transfer learning with comparative analysis of dropout regularization and activation functions.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/cnn_scene_classification/";
            },},{id: "projects-crazyalarm-wake-up-by-completing-missions",
          title: 'CrazyAlarm – Wake Up by Completing Missions',
          description: "An iOS alarm you can&#39;t snooze your way out of. Do squats, find a mug, or say a word on the beat, all verified on-device with computer vision and speech recognition.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/crazyalarm/";
            },},{id: "projects-membership-inference-attacks-on-stock-prediction-models",
          title: 'Membership Inference Attacks on Stock Prediction Models',
          description: "Investigating vulnerabilities of stock prediction models to Membership Inference Attacks (MIA) using Transformer, LSTM, and MambaStock architectures.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/membership_inference_attacks/";
            },},{id: "projects-object-detection-using-faster-r-cnn-and-yolo",
          title: 'Object Detection Using Faster R-CNN and YOLO',
          description: "Comprehensive comparison of Faster R-CNN and YOLOv8 for object detection on a custom dataset with laptop, mouse, keyboard, and utensils.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/object_detection_yolo_rcnn/";
            },},{id: "projects-paraframe-parallel-agent-framework-for-long-video-qa",
          title: 'ParaFrame – Parallel Agent Framework for Long-Video QA',
          description: "A parallel agent-based framework for efficient long-video question answering built on a Mixture-of-Experts (MoE) architecture.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/paraframe/";
            },},{id: "projects-pocket-build-ship-ios-apps-without-a-mac",
          title: 'Pocket Build – Ship iOS Apps Without a Mac',
          description: "A web console and native app that trigger cloud iOS builds, from a phone, a Windows PC, or a ChatGPT conversation, and deliver installable IPAs through SideStore or TestFlight.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/pocket_build/";
            },},{id: "projects-prospectus-ai",
          title: 'Prospectus AI',
          description: "A multi-agent system that turns a company&#39;s spreadsheets into a structured, citation-ready IPO prospectus working draft for sponsors and counsel.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/prospectus_ai/";
            },},{id: "projects-smoothguard-robust-defense-for-multimodal-llms",
          title: 'SmoothGuard – Robust Defense for Multimodal LLMs',
          description: "A lightweight, model-agnostic defense for multimodal large language models that improves robustness against adversarial attacks using noise perturbation and clustering aggregation.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/smoothguard/";
            },},{id: "projects-sprout-social-practice-for-autistic-children",
          title: 'Sprout – Social Practice for Autistic Children',
          description: "A speech-driven practice world where autistic children rehearse real social moments, like joining play at a playground, with an adaptive AI coach and a caregiver dashboard.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/sprout/";
            },},{id: "projects-unilibplus-university-library-management-system",
          title: 'UniLibPlus – University Library Management System',
          description: "A Flask-based web application for managing a university library system, including patrons and book catalogs, backed by a MySQL database.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/unilibplus/";
            },},{id: "projects-voicecraft-on-device-transcription-for-iphone",
          title: 'VoiceCraft – On-Device Transcription for iPhone',
          description: "A native iOS recorder with live captions that runs OpenAI Whisper entirely on the phone. No API key, no server, and it works offline once the model is cached.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/voicecraft/";
            },},{id: "projects-youtube-video-crawler",
          title: 'YouTube Video Crawler',
          description: "A professional, modular Python tool for scraping and downloading YouTube videos with support for authentication, configurable search parameters, and batch processing.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/youtube_video_crawler/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%6C%6C%65%6E%73@%61%6E%64%72%65%77.%63%6D%75.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/GuangzhiSu", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/guangzhi-su", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=FL3wqrcAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
