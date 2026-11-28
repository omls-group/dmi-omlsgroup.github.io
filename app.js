(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const OR = id => ({ l: "OpenReview", u: "https://openreview.net/forum?id=" + id });
  const AX = u => ({ l: "arXiv", u });

  /* ---------- Publications (source: group Publications page) ---------- */
  const PUBS = [
    // 2026
    { y: 2026, v: "NeurIPS 2026", t: "What's in a Smoothness Constant? Tighter Rates for Local SGD with Bounded Second-order Heterogeneity", a: "Kumar Kshitij Patel*, Rustem Islamov*, Sebastian Stich, Aurelien Lucchi, Lingxiao Wang", k: [AX("https://arxiv.org/pdf/2607.14731"), OR("u0RipLyQNB")] },
    { y: 2026, v: "NeurIPS 2026", t: "Beyond a Single Explanation of the Adam-SGD Gap", a: "Chenxiang Zhang*, Rustem Islamov*, Enea Monzio Compagnoni, Jun Pang, Aurelien Lucchi, Antonio Orvieto", k: [AX("https://arxiv.org/pdf/2606.14259"), OR("gs38iA3FeE")] },
    { y: 2026, v: "ICML 2026", t: "On the Interaction of Batch Noise, Adaptivity, and Compression, under (L_0, L_1)-Smoothness: An SDE Approach", a: "Enea Monzio Compagnoni, Rustem Islamov, Frank Norbert Proske, Eduard Gorbunov, Aurelien Lucchi, Antonio Orvieto", k: [AX("https://arxiv.org/pdf/2506.00181"), OR("Pmsc4yytlf")] },
    { y: 2026, v: "ICML 2026", t: "Multi-Task GRPO: Reliable LLM Reasoning Across Tasks", a: "Shyam Sundhar Ramesh, Xiaotong Ji, Matthieu Zimmer, Sangwoong Yoon, Zhiyong Wang, Haitham Bou Ammar, Aurelien Lucchi, Ilija Bogunovic", k: [OR("zA3KhRZ9A5"), { l: "Code", u: "https://github.com/rsshyam/MT-GRPO" }] },
    { y: 2026, v: "UAI 2026", t: "Byzantine-Robust and Differentially Private Federated Optimization under Weaker Assumptions", a: "Rustem Islamov, Grigory Malinovsky, Alexander Gaponov, Aurelien Lucchi, Peter Richtárik, Eduard Gorbunov", k: [AX("https://arxiv.org/abs/2603.23472"), OR("pEUxsRj5F4")] },
    { y: 2026, v: "ICML 2026", t: "On the Role of Batch Size in Stochastic Conditional Gradient Methods", a: "Rustem Islamov, Roman Machacek, Aurelien Lucchi, Antony Silveti-Falls, Eduard Gorbunov, Volkan Cevher", k: [AX("https://arxiv.org/abs/2603.21191"), OR("yTFTLj7MoN")] },
    { y: 2026, v: "ICML 2026", oral: true, t: "Non-Euclidean Gradient Descent Operates at the Edge of Stability", a: "Rustem Islamov, Michael Crawshaw, Jeremy Cohen, Robert Gower", k: [AX("https://arxiv.org/abs/2603.05002"), OR("v0STwakyk5")] },
    { y: 2026, v: "ICLR 2026", t: "Optimizer choice matters for the emergence of Neural Collapse", a: "Jim Zhao, Tin Sum Cheng, Wojciech Masarczyk, Aurelien Lucchi", k: [AX("https://arxiv.org/abs/2602.16642"), OR("9EPYWJrib1")] },
    // 2025
    { y: 2025, v: "ICML 2026", t: "Why Do We Need Warm-up? A Theoretical Perspective", a: "Foivos Alimisis*, Rustem Islamov*, Aurelien Lucchi", k: [AX("https://arxiv.org/abs/2510.03164"), OR("a6fo32UnpU")] },
    { y: 2025, v: "ICLR 2026", t: "Adaptive Methods Are Preferable in High Privacy Settings: An SDE Perspective", a: "Enea Monzio Compagnoni, Alessandro Stanghellini, Rustem Islamov, Aurelien Lucchi, Anastasia Koloskova", k: [AX("https://arxiv.org/abs/2603.03226"), OR("hSpA4DAoMk")] },
    { y: 2025, v: "", t: "Improving Quantum Neural Networks exploration by Noise-Induced Equalization", a: "Francesco Scala, Giacomo Guarnieri, Aurelien Lucchi", k: [AX("https://arxiv.org/abs/2511.09428")] },
    { y: 2025, v: "", t: "Sharp Generalization Bounds for Foundation Models with Asymmetric Randomized Low-Rank Adapters", a: "Anastasis Kratsios, Tin Sum Cheng, Aurelien Lucchi, Haitz Sáez de Ocáriz Borde", k: [AX("https://arxiv.org/abs/2506.14530")] },
    { y: 2025, v: "", t: "Trainability of Quantum Models Beyond Known Classical Simulability", a: "Sabri Meyer, Francesco Scala, Francesco Tacchino, Aurelien Lucchi", k: [AX("https://arxiv.org/abs/2507.06344")] },
    { y: 2025, v: "", t: "Beyond Universal Approximation Theorems: Algorithmic Uniform Approximation by Neural Networks Trained with Noisy Data", a: "Anastasis Kratsios, Tin Sum Cheng, Daniel Roy", k: [AX("https://arxiv.org/abs/2509.00924")] },
    { y: 2025, v: "NeurIPS 2025", t: "Enhancing Optimizer Stability: Momentum Adaptation of the NGN Step-size", a: "Rustem Islamov, Niccolò Ajroldi, Antonio Orvieto, Aurelien Lucchi", k: [AX("https://arxiv.org/abs/2508.15071"), { l: "Publication page", u: "https://rustem-islamov.github.io/publication/25_ngnm/" }] },
    { y: 2025, v: "", t: "Double Momentum and Error Feedback for Clipping with Fast Rates and Differential Privacy", a: "Rustem Islamov, Samuel Horvàth, Aurelien Lucchi, Peter Richtàrik, Eduard Gorbunov", k: [AX("https://arxiv.org/abs/2502.11682"), { l: "Project page", u: "https://rustem-islamov.github.io/publication/25_clip21m/" }] },
    { y: 2025, v: "ICML 2025", t: "Safe-EF: Error Feedback for Nonsmooth Constrained Optimization", a: "Rustem Islamov, Yarden As, Ilyas Fatkhullin", k: [AX("https://arxiv.org/abs/2505.06053"), OR("9D5aM5LQ3Y")] },
    // 2024
    { y: 2024, v: "AISTATS 2025", oral: true, t: "Unbiased and Sign Compression in Distributed Learning: Comparing Noise Resilience via SDEs", a: "Enea Monzio Compagnoni, Rustem Islamov, Frank Norbert Proske, Aurelien Lucchi", k: [AX("https://arxiv.org/abs/2502.17009"), OR("RRrftHtEfK")] },
    { y: 2024, v: "ICLR 2025", t: "Adaptive Methods through the Lens of SDEs: Theoretical Insights on the Role of Noise", a: "Enea Monzio Compagnoni, Tianlin Liu, Rustem Islamov, Frank Norbert Proske, Antonio Orvieto, Aurelien Lucchi", k: [AX("https://arxiv.org/abs/2411.15958"), OR("ww3CLRhF1v")] },
    { y: 2024, v: "NeurIPS 2024", t: "Loss Landscape Characterization of Neural Networks without Over-Parametrization", a: "Rustem Islamov, Niccolò Ajroldi, Antonio Orvieto, Aurelien Lucchi", k: [AX("https://arxiv.org/abs/2410.12455"), OR("h0a3p5WtXU")] },
    { y: 2024, v: "NeurIPS 2024", t: "Theoretical characterisation of the Gauss-Newton conditioning in Neural Networks", a: "Jim Zhao, Sidak Pal Singh, Aurelien Lucchi", k: [AX("https://arxiv.org/pdf/2411.02139"), OR("fpOnUMjLiO")] },
    { y: 2024, v: "NeurIPS 2024", t: "A Comprehensive Analysis on the Learning Curve in Kernel Ridge Regression", a: "Tin Sum Cheng, Aurelien Lucchi, Anastasis Kratsios, David Belius", k: [AX("https://arxiv.org/abs/2410.17796"), OR("IMlDpZmLnL")] },
    { y: 2024, v: "AISTATS 2025", oral: true, t: "Cubic regularized subspace Newton for non-convex optimization", a: "Jim Zhao, Aurelien Lucchi, Nikita Doikov", k: [AX("https://arxiv.org/abs/2406.16666"), OR("FI1Q9Bi4rH")] },
    { y: 2024, v: "ICLR 2025", t: "Towards Faster Decentralized Stochastic Optimization with Communication Compression", a: "Rustem Islamov*, Yuan Gao*, Sebastian U Stich", k: [AX("https://arxiv.org/abs/2405.20114"), OR("CMMpcs9prj")] },
    { y: 2024, v: "AISTATS 2024", t: "SDEs for Minimax Optimization", a: "Enea Monzio Compagnoni, Antonio Orvieto, Hans Kersting, Frank Proske, Aurelien Lucchi", k: [AX("https://arxiv.org/abs/2402.12508"), { l: "Proceedings", u: "https://proceedings.mlr.press/v238/monzio-compagnoni24a.html" }] },
    { y: 2024, v: "ICML 2024", t: "Characterizing overfitting in kernel ridgeless regression through the eigenspectrum", a: "Tin Sum Cheng, Aurelien Lucchi, Anastasis Kratsios, David Belius", k: [AX("https://arxiv.org/abs/2402.01297"), OR("DRBgNQ2N7U")] },
    // 2023
    { y: 2023, v: "ICLR 2024", t: "EControl: Fast Distributed Optimization with Compression and Error Control", a: "Yuan Gao*, Rustem Islamov*, Sebastian Stich", k: [AX("https://arxiv.org/abs/2311.05645"), OR("lsvlvWB9vz")] },
    { y: 2023, v: "AISTATS 2024", t: "AsGrad: A Sharp Unified Analysis of Asynchronous-SGD Algorithms", a: "Rustem Islamov, Mher Safaryan, Dan Alistarh", k: [AX("https://arxiv.org/abs/2310.20452"), { l: "Proceedings", u: "https://proceedings.mlr.press/v238/islamov24a.html" }] },
    { y: 2023, v: "NeurIPS 2023", t: "A theoretical analysis of the test error of finite-rank kernel ridge regression", a: "Tin Sum Cheng, Aurelien Lucchi, Anastasis Kratsios, Ivan Dokmanić, David Belius", k: [AX("https://arxiv.org/abs/2310.00987"), { l: "NeurIPS", u: "https://proceedings.neurips.cc/paper_files/paper/2023/hash/0f580c1ace3b857a390575ca42de7938-Abstract-Conference.html" }] },
    { y: 2023, v: "ICML 2023", t: "An SDE for Modeling SAM: Theory and Insights", a: "Enea Monzio Compagnoni, Luca Biggio, Antonio Orvieto, Frank Norbert Proske, Hans Kersting, Aurelien Lucchi", k: [AX("https://arxiv.org/abs/2301.08203"), { l: "Proceedings", u: "https://proceedings.mlr.press/v202/monzio-compagnoni23a.html" }] }
  ];

  /* ---------- News (source: group News page) ---------- */
  const L = (l, u) => ({ l, u });
  const NEWS = [
    { y: 2026, k: "People", c: "#0e9a7f", t: "Jan Schmelzer joined as a PhD student", links: [L("LinkedIn", "https://de.linkedin.com/in/jan-schmelzer-244831109")] },
    { y: 2026, k: "Papers", c: "#2563c9", t: "Two NeurIPS 2026 papers accepted", items: ["Beyond a Single Explanation of the Adam-SGD Gap (Zhang, Islamov, Monzio Compagnoni, Pang, Lucchi, Orvieto)", "What's in a Smoothness Constant? Tighter Rates for Local SGD with Bounded Second-order Heterogeneity (Patel, Islamov, Stich, Lucchi, Wang)"] },
    { y: 2026, k: "People", c: "#0e9a7f", t: "Tin Sum became the group's first PhD graduate", p: "We wish them well in their future career." },
    { y: 2026, k: "People", c: "#0e9a7f", t: "Antonio Lopardo joined as a PhD student", p: "Jointly supervised by Prof. Bogunovic." },
    { y: 2026, k: "Events", c: "#19a7c4", t: "The group co-organized the Swiss Optimization Symposium", p: "Held at Monte Verità.", links: [L("Program", "https://swiss-opt.github.io/program/")] },
    { y: 2026, k: "Events", c: "#19a7c4", t: "Enea, Foivos and Rustem attended ICML 2026 in Seoul", p: "They presented four group papers." },
    { y: 2026, k: "Events", c: "#19a7c4", t: "Rustem and Foivos attended SIAM OP26 in Edinburgh", p: "They presented the group's research." },
    { y: 2026, k: "Papers", c: "#2563c9", t: "Five papers accepted to ICML 2026 in Seoul", p: "One was selected for an oral presentation.", items: ["On the Interaction of Batch Noise, Adaptivity, and Compression, under (L_0, L_1)-Smoothness: An SDE Approach", "Multi-Task GRPO: Reliable LLM Reasoning Across Tasks", "On the Role of Batch Size in Stochastic Conditional Gradient Methods", "Non-Euclidean Gradient Descent Operates at the Edge of Stability (oral)", "Why Do We Need Warm-up? A Theoretical Perspective"] },
    { y: 2026, k: "Papers", c: "#2563c9", t: "One paper accepted to UAI 2026 in Amsterdam", p: "Byzantine Robust and Differentially Private Federated Optimization under Weaker Assumptions." },
    { y: 2025, k: "People", c: "#0e9a7f", t: "Timur Kharisov joined as a new PhD student" },
    { y: 2025, k: "People", c: "#0e9a7f", t: "Vrund and Nadezhda joined as new PhD students" },
    { y: 2025, k: "Papers", c: "#2563c9", t: "One paper accepted to NeurIPS 2025", p: "Enhancing Optimizer Stability: Momentum Adaptation of The NGN Step-size.", links: [L("Publication page", "https://rustem-islamov.github.io/publication/25_ngnm/")] },
    { y: 2025, k: "People", c: "#0e9a7f", t: "Foivos Alimisis joined as a postdoctoral fellow", links: [L("Website", "https://sites.google.com/view/foivos-alimisis")] },
    { y: 2025, k: "Papers", c: "#2563c9", t: "Two papers accepted to ICLR 2025", items: ["Adaptive Methods through the Lens of SDEs: Theoretical Insights on the Role of Noise", "Towards Faster Decentralized Stochastic Optimization with Communication Compression"], links: [L("SDE paper", "https://rustem-islamov.github.io/publication/24_sde_adam/"), L("Compression paper", "https://rustem-islamov.github.io/publication/24_motef/")] },
    { y: 2025, k: "Papers", c: "#2563c9", t: "Two papers accepted to AISTATS 2025, both as orals", items: ["Unbiased and Sign Compression in Distributed Learning: Comparing Noise Resilience via SDEs", "Cubic regularized subspace Newton for non-convex optimization"] },
    { y: 2025, k: "People", c: "#0e9a7f", t: "January 2025: Francesco Scala joined as a postdoctoral fellow", p: "He works on the quantum ML project with IBM.", links: [L("Website", "https://fran-scala.github.io/")] },
    { y: 2024, k: "Events", c: "#19a7c4", t: "December 2024: Jim, Tin Sum and Aurelien attended NeurIPS 2024 in Vancouver", links: [L("NeurIPS", "https://neurips.cc/")] },
    { y: 2024, k: "Events", c: "#19a7c4", t: "December 2024: Rustem attended the NeurIPS@Paris workshop", links: [L("Workshop", "https://neuripsinparis.github.io/neurips2024paris/")] },
    { y: 2024, k: "Papers", c: "#2563c9", t: "October 2024: Three papers accepted to NeurIPS 2024 in Vancouver", items: ["Theoretical characterization of Gauss-Newton conditioning in Neural networks", "A Comprehensive Analysis on the Learning Curve in Kernel Ridge Regression", "Loss Landscape Characterization of Neural Networks without Over-Parametrization"] },
    { y: 2024, k: "Funding", c: "#1f5fbf", t: "August 2024: The group received an SNF Consolidator grant of 1.7M CHF", links: [L("Details", "https://www.unibas.ch/en/News-Events/News/Uni-People/SNSF-Consolidator-Grants-for-two-researchers.html")] },
    { y: 2024, k: "Events", c: "#19a7c4", t: "July 2024: Tin Sum Cheng and Emanuele Francazi presented at ICML 2024", links: [L("ICML", "https://icml.cc/Conferences/2024")] },
    { y: 2024, k: "Events", c: "#19a7c4", t: "June 2024: Several members attended the Applied Algorithms for ML workshop in Paris", links: [L("Workshop", "https://aaforml.com/")] },
    { y: 2024, k: "Events", c: "#19a7c4", t: "May 2024: Enea Monzio Compagnoni and Rustem Islamov presented at AISTATS 2024", links: [L("AISTATS", "https://aistats.org/aistats2024/")] },
    { y: 2024, k: "Events", c: "#19a7c4", t: "March 2024: Tin Sum Cheng and Emanuele Francazi presented at DeepK2024", links: [L("DeepK 2024", "https://www.esat.kuleuven.be/stadius/E/DEEPK2024/index.php")] },
    { y: 2024, k: "Events", c: "#19a7c4", t: "February 2024: Rustem Islamov attended the Rising Stars in AI Symposium 2024", links: [L("Symposium", "https://cemse.kaust.edu.sa/ai/aii-symp-2024")] }
  ];

  /* ---------- Team (source: group Team page) ---------- */
  const TEAM = [
    { n: "Aurelien Lucchi", g: "Professor", e: "aurelien.lucchi@unibas.ch", w: ["Personal page", "https://alucchi.github.io/"] },
    { n: "Francesco Scala", g: "Postdocs", r: "Research Postdoctoral Fellow", e: "francesco.scala@unibas.ch", w: ["Personal page", "https://fran-scala.github.io/"] },
    { n: "Foivos Alimisis", g: "Postdocs", r: "Research Postdoctoral Fellow", e: "foivos.alimisis@unibas.ch", w: ["Personal page", "https://sites.google.com/view/foivos-alimisis"] },
    { n: "Navish Kumar", g: "PhD students", e: "navish.kumar@unibas.ch", w: ["Personal page", "https://kumarnavish.github.io/"] },
    { n: "Jim Zhao", g: "PhD students", e: "jim.zhao@unibas.ch", w: ["Personal page", "https://jydzhao.github.io"] },
    { n: "Rustem Islamov", g: "PhD students", e: "rustem.islamov@unibas.ch", w: ["Personal page", "https://rustem-islamov.github.io/"] },
    { n: "Sabri Meyer", g: "PhD students", e: "sabri.meyer@unibas.ch", w: ["Personal page", "https://sabrimeyer.github.io/"] },
    { n: "Nadezhda Ilieva", g: "PhD students", e: "nadezhda.ilieva@unibas.ch", w: ["Personal page", "https://ilievanadezhda.github.io"] },
    { n: "Vrund Shah", g: "PhD students", e: "vrundashishkumar.shah@unibas.ch", w: ["Google Scholar", "https://scholar.google.com/citations?user=KY2nW2oAAAAJ&hl=en"] },
    { n: "Timur Kharisov", g: "PhD students", e: "timur.kharisov@unibas.ch", w: ["Google Scholar", "https://scholar.google.com/citations?user=qWasd7MAAAAJ&hl=en"] },
    { n: "Robin Faro", g: "PhD students", e: "robin.faro@unibas.ch", w: ["Google Scholar", "https://scholar.google.com/citations?user=ntjwuuMAAAAJ&hl=it"] },
    { n: "Antonio Lopardo", g: "PhD students", e: "antonio.lopardo@unibas.ch", w: ["Personal page", "https://antoniolopardo.github.io/"] },
    { n: "Jan Schmelzer", g: "PhD students", e: "jan.schmelzer@unibas.ch", w: ["LinkedIn", "https://de.linkedin.com/in/jan-schmelzer-244831109"] },
    { n: "Tin Sum Cheng", g: "Alumni", r: "Former member · Postdoc at University of Basel", w: ["Personal page", "https://tscheng516.github.io/personal_page/"] },
    { n: "Enea Monzio Compagnoni", g: "Alumni", r: "Former member · PhD student · Intern at Google", w: ["Personal page", "https://eneamc.github.io/"] }
  ];
  const ROLE = { "Professor": "Professor", "Postdocs": "Postdoctoral fellow", "PhD students": "PhD student", "Alumni": "Alumni" };
  const AV = [["#0d5563", "#19a7c4"], ["#2563c9", "#2fb7b0"], ["#0e9a7f", "#2563c9"], ["#1f5fbf", "#0e9a7f"], ["#0d4f5c", "#3ddcb2"], ["#2fb7b0", "#1f5fbf"], ["#0e7f77", "#2563c9"]];

  const COURSES = [
    ["Spring Semester 2026", "Continuous Optimization", 297697],
    ["Fall Semester 2025", "Foundations of Deep Learning", 293640],
    ["Spring Semester 2025", "Continuous Optimization", 291138],
    ["Fall Semester 2024", "Foundations of Deep Learning", 285218],
    ["Spring Semester 2024", "Continuous Optimization", 283033],
    ["Fall Semester 2023", "Foundations of Deep Learning", 277319],
    ["Spring Semester 2023", "Continuous Optimization", 274404]
  ];

  const D = "https://docs.google.com/document/d/";
  const PROJECTS = [
    { area: "Deep Learning", c: ["#2563c9", "#19a7c4"], list: [
      ["Stochastic Gradient Langevin Dynamics: SDE Foundations and Sign-Based Improvements", D + "1QttXQ0Y3iqIobus3UZ6Bwis2N7Uhv5as6GUjMkDC67o/edit?usp=sharing"],
      ["Sharpness Dynamics in State Space Models", "https://drive.google.com/file/d/1Ex93QdIOhLNPYksYgPFgiXftn5aNg1nr/view?usp=drive_link"]] },
    { area: "Optimization", c: ["#19a7c4", "#0e9a7f"], list: [
      ["Memory-Efficient Optimizers for Training LLMs", D + "13nIC3COK2nxPVDOQGCVdSvR99CyEgSvth4_nbCDjYOQ/edit?usp=sharing"],
      ["Benchmarking Muon-type Algorithms for LLM Training", D + "10n9tS1Sttk58CMrpsAJxIN1ksRxTrdUwq9CDRSIPMVw/edit?usp=sharing"],
      ["Optimization Under Generalized Smoothness", D + "1szVWH5ikOrjDzf6CcN-mQ1YrmEHpHYHZHRgncRP0WIA/edit?usp=sharing"],
      ["Scheduling precision for quantized training", D + "12DqHgxcYnr1wiphwc5DDe6JsMMigy076TkgfgVTNJUw/edit?usp=sharing"]] },
    { area: "Quantum", c: ["#0e9a7f", "#7cc94a"], list: [
      ["Computational Complexity of Approximated Parameterized Quantum Models", D + "1H_F87UDIvlPOR2vrMwZi1IDM-e_x7SZhBLYlc0zreus/edit?usp=drive_link"],
      ["Spectral Bias in Classical and Quantum Neural Networks", D + "1DHePsk2cBt4uZnRBhC0_-X0tEeeajiN0hNeGbEvHg_c/edit?usp=sharing"],
      ["Spectral de-biasing in hybrid classical-quantum neural networks (industry-partnered)", D + "1TiYVPACexfxn-KdQ1w9xrIu2Hxj9oNpNDyN2xJh-MLI/edit?tab=t.0#heading=h.qe22kypdo1gc"]] },
    { area: "Continual Learning", c: ["#1f5fbf", "#2fb7b0"], list: [
      ["Comparing LoRA with Replay Methods Under the Same Memory Constraint", "https://www.overleaf.com/read/mbxwxdjhnkwb#fb9eb1"]] }
  ];

  const RESEARCH = [
    { c: ["#2563c9", "#19a7c4"], t: "Stochastic optimization and machine learning", s: "Better stochastic gradient methods: adaptive step sizes, momentum, second-order information and variance reduction, plus the role of SGD noise in generalization." },
    { c: ["#19a7c4", "#0e9a7f"], t: "Deep learning theory", s: "Why normalization helps, how rank collapse at initialization affects Transformers, and why adaptive methods such as Adam work better for them." },
    { c: ["#0e9a7f", "#7cc94a"], t: "Quantum machine learning", s: "A project with IBM on trainability and exploration of quantum models, led by our postdoctoral fellows." }
  ];

  /* ---------- helpers ---------- */
  const state = { team: "All", news: "All", year: "All", q: "" };
  const linksHTML = k => k && k.length ? `<div class="links-row">${k.map(x => `<a href="${x.u}" target="_blank" rel="noopener">${x.l} ↗</a>`).join("")}</div>` : "";
  const pubHTML = p => `<article class="pub"><div class="venue">${p.v ? `<b>${p.v}</b>` : `<b>Preprint</b>`}${p.oral ? '<em class="oral" style="font-style:normal">ORAL</em>' : ""}</div><div><h3>${p.t}</h3><p class="authors">${p.a}</p>${linksHTML(p.k)}</div></article>`;
  const newsHTML = n => `<div class="nitem" style="--c:${n.c}"><div class="k">${n.k}</div><h3>${n.t}</h3>${n.p ? `<p>${n.p}</p>` : ""}${n.items ? `<ul>${n.items.map(i => `<li>${i}</li>`).join("")}</ul>` : ""}${linksHTML(n.links ? n.links.map(x => ({ l: x.l, u: x.u })) : null)}</div>`;
  const chip = (label, pressed, attr) => `<button class="chip" type="button" aria-pressed="${pressed}" ${attr}>${label}</button>`;

  /* ---------- renderers ---------- */
  function renderHome() {
    $("#home-research").innerHTML = RESEARCH.map(r => `<article class="rcard" style="--c1:${r.c[0]};--c2:${r.c[1]}"><span class="mono">Theme</span><h3>${r.t}</h3><p>${r.s}</p></article>`).join("");
    $("#home-pubs").innerHTML = PUBS.slice(0, 4).map(pubHTML).join("");
    $("#home-news").innerHTML = NEWS.slice(0, 4).map(newsHTML).join("");
  }
  function renderTeam() {
    const groups = ["All", "Professor", "Postdocs", "PhD students", "Alumni"];
    $("#team-filter").innerHTML = groups.map(g => chip(g, state.team === g, `data-team="${g}"`)).join("");
    const TITLES2 = { "Professor": "Professor", "Postdocs": "Postdoctoral fellows", "PhD students": "PhD students", "Alumni": "Alumni" };
    const card = (m, i) => {
      const ini = m.n.split(" ").map(s => s[0]).slice(0, 2).join("");
      const a = AV[i % AV.length];
      return `<article class="tcard" style="--a1:${a[0]};--a2:${a[1]}"><div class="who"><div class="avatar" aria-hidden="true">${ini}</div><div><h3>${m.n}</h3><div class="role">${m.r || ROLE[m.g]}</div></div></div>${m.e ? `<a class="mail" href="mailto:${m.e}">${m.e}</a>` : ""}<div class="links-row"><a href="${m.w[1]}" target="_blank" rel="noopener">${m.w[0]} ↗</a></div></article>`;
    };
    $("#team-grid").innerHTML = groups.slice(1).filter(g => state.team === "All" || state.team === g).map(g => {
      const members = TEAM.map((m, i) => ({ m, i })).filter(({ m }) => m.g === g);
      return members.length ? `<section class="team-sec" aria-label="${TITLES2[g]}"><h2>${TITLES2[g]} <span class="count">${members.length}</span></h2><div class="grid g3">${members.map(({ m, i }) => card(m, i)).join("")}</div></section>` : "";
    }).join("");
  }
  function renderNews() {
    const years = ["All", "2026", "2025", "2024"];
    $("#news-filter").innerHTML = years.map(y => chip(y, state.news === y, `data-news="${y}"`)).join("");
    let html = "", last = null;
    NEWS.filter(n => state.news === "All" || String(n.y) === state.news).forEach(n => {
      if (n.y !== last) { html += `<h2 class="yr">${n.y}</h2>`; last = n.y; }
      html += newsHTML(n);
    });
    $("#news-list").innerHTML = html;
  }
  function renderPubs() {
    const years = ["All", "2026", "2025", "2024", "2023"];
    $("#pub-years").innerHTML = years.map(y => chip(y, state.year === y, `data-year="${y}"`)).join("");
    const q = state.q.toLowerCase();
    const list = PUBS.filter(p => (state.year === "All" || String(p.y) === state.year) && (!q || (p.t + " " + p.a + " " + p.v).toLowerCase().includes(q)));
    $("#pub-count").textContent = `Showing ${list.length} of ${PUBS.length} papers`;
    let html = "", last = null;
    list.forEach(p => { if (p.y !== last) { html += `<h2 class="year-head">${p.y}</h2>`; last = p.y; } html += pubHTML(p); });
    $("#pub-list").innerHTML = html || '<div class="empty">No papers match. Clear the filter or change the search.</div>';
  }
  function renderStatic() {
    $("#course-grid").innerHTML = COURSES.map(c => `<a class="course" href="https://vorlesungsverzeichnis.unibas.ch/en/course-directory?id=${c[2]}" target="_blank" rel="noopener"><span class="mono">${c[0]}</span><h3>${c[1]}</h3><span class="go">Course directory ↗</span></a>`).join("");
    $("#project-grid").innerHTML = PROJECTS.map(p => `<article class="rcard" style="--c1:${p.c[0]};--c2:${p.c[1]}"><span class="mono">Area</span><h3>${p.area}</h3><ul class="proj">${p.list.map(x => `<li><a href="${x[1]}" target="_blank" rel="noopener">${x[0]} ↗</a></li>`).join("")}</ul></article>`).join("");
  }

  /* ---------- events ---------- */
  document.addEventListener("click", e => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.team) { state.team = t.dataset.team; renderTeam(); }
    else if (t.dataset.news) { state.news = t.dataset.news; renderNews(); }
    else if (t.dataset.year) { state.year = t.dataset.year; renderPubs(); }
  });
  $("#pub-search").addEventListener("input", e => { state.q = e.target.value; renderPubs(); });
  $("#theme").onclick = () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("omls-theme", root.dataset.theme); } catch (_) {}
  };
  try { const s = localStorage.getItem("omls-theme"); if (s) document.documentElement.dataset.theme = s; } catch (_) {}

  /* ---------- router ---------- */
  const PAGES = ["home", "team", "news", "publications", "teaching", "students", "openings", "contact"];
  const TITLES = { students: "For Students" };
  let first = true;
  function route() {
    let h = location.hash.slice(1);
    if (!PAGES.includes(h)) h = "home";
    PAGES.forEach(p => { $("#page-" + p).hidden = p !== h; });
    $$("#nav a").forEach(a => a.dataset.p === h ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    document.title = h === "home" ? "OMLS Group" : "OMLS Group · " + (TITLES[h] || h[0].toUpperCase() + h.slice(1));
    const cur = $("#nav a[aria-current]");
    if (cur) cur.scrollIntoView({ inline: "center", block: "nearest" });
    if (!first) window.scrollTo(0, 0);
    first = false;
  }
  window.addEventListener("hashchange", route);

  renderHome(); renderTeam(); renderNews(); renderPubs(); renderStatic(); route();
})();
