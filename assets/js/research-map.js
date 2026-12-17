// research-map: draws the map that build.py lays out. build.py puts the data and the styles into this
// file (the two placeholders below) and writes the result to site/research-map.js.
// Each theme is a bubble and each paper a dot (filled: published; hollow: working paper). Pointing at a
// dot shows its title and the papers it is linked to; clicking it opens a card. Clicking a bubble or a
// theme name shows only that theme. Map / Timeline switches the view. A narrow screen (a phone) gets the
// same map turned on its side: themes stacked down the page, years running down the timeline.
(function () {
  var D = {"owner":"Jon Green","layouts":{"wide":{"W":600,"H":272,"Ht":272,"map":[[252.1,74.0],[352.9,83.4],[296.9,186.8],[377.5,111.9],[258.9,94.5],[316.4,176.4],[245.1,111.7],[236.4,90.5],[380.5,89.1],[356.8,104.8]],"time":[[277.0,51.7],[361.8,123.0],[371.3,194.3],[380.8,123.0],[371.3,51.7],[465.7,194.3],[550.5,51.7],[569.5,51.7],[550.5,123.0],[569.5,123.0]],"labels":[{"x":230.9,"y":21.9,"size":13.9,"lines":["News and","misinformation online"],"w":163,"anchor":"middle"},{"x":380.5,"y":21.9,"size":13.9,"lines":["Political talk and","representation"],"w":140,"anchor":"middle"},{"x":305.8,"y":246.9,"size":13.2,"lines":["Methods for text","and experiments"],"w":118,"anchor":"middle"}],"halos":[{"x":230.9,"y":89.4,"r":43.5},{"x":380.5,"y":89.4,"r":43.5},{"x":305.8,"y":195.0,"r":36.6}],"axis":{"left":277,"right":40,"top":8,"lane":71.3,"y0":2022,"y1":2025}},"tall":{"W":320,"H":324,"Ht":176,"map":[[115.2,113.8],[128.2,210.7],[227.0,155.4],[154.3,225.1],[129.2,95.9],[216.7,174.9],[151.5,100.9],[136.7,116.9],[123.3,250.9],[133.5,231.6]],"time":[[89.0,71.5],[169.5,98.5],[269.0,98.5],[188.5,98.5],[89.0,98.5],[269.0,125.5],[79.5,152.5],[98.5,152.5],[169.5,152.5],[188.5,152.5]],"labels":[{"x":129.7,"y":21.9,"size":13.9,"lines":["News and","misinformation online"],"w":163,"anchor":"middle"},{"x":129.7,"y":298.4,"size":13.9,"lines":["Political talk and","representation"],"w":140,"anchor":"middle"},{"x":268.0,"y":74.0,"size":13.2,"lines":["Methods","for text","and","experiments"],"w":81,"anchor":"end"}],"halos":[{"x":129.7,"y":89.4,"r":43.5},{"x":129.7,"y":239.0,"r":43.5},{"x":235.2,"y":164.2,"r":36.6}],"axis":{"tall":true,"left":44,"top":58,"colw":90.0,"yh":27,"y0":2022,"y1":2025,"names":[["News and","misinformation","online"],["Political talk","and","representation"],["Methods for","text and","experiments"]],"fs":10.0}}},"themes":[{"id":"news-and-misinformation-online","name":"News and misinformation online","color":"#0b4f6c"},{"id":"political-talk-and-representation","name":"Political talk and representation","color":"#c2563f"},{"id":"methods-for-text-and-experiments","name":"Methods for text and experiments","color":"#5f8a3a"}],"papers":[{"t":"Online Engagement with 2020 Election Misinformation and Turnout in the 2021 Georgia Runoff Election","h":"Election misinformation and Georgia runoff turnout","a":["Jon Green","William Hobbs","Stefan McCabe","David Lazer"],"v":"Proceedings of the National Academy of Sciences","y":"2022","w":false,"u":"https://www.pnas.org/doi/full/10.1073/pnas.2115900119","s":"Finds relationships between public engagement with 2020 election conspiracy theories on Twitter and turnout in the 2021 Georgia runoff election.","ab":"Following the 2020 general election, Republican elected officials, including then-President Donald Trump, promoted conspiracy theories claiming that Joe Biden\u2019s close victory in Georgia was fraudulent. Such conspiratorial claims could implicate participation in the Georgia Senate runoff election in different ways\u2014signaling that voting doesn\u2019t matter, distracting from ongoing campaigns, stoking political anger at out-partisans, or providing rationalizations for (lack of) enthusiasm for voting during a transfer of power. Here, we evaluate \u2026","f":"","th":0},{"t":"Inequalities in Online Representation: Who follows their own member of Congress on Twitter?","h":"Who follows their member of Congress on Twitter?","a":["Stefan McCabe","Jon Green","Pranav Goel","David Lazer"],"v":"Journal of Quantitative Description: Digital Media","y":"2023","w":false,"u":"https://journalqd.org/article/view/4100","s":"Finds that Twitter users who follow their own member of Congress are older, live in wealthier areas of their district, and are more politically and demographically similar to the member than users who do not.","ab":"Members of Congress increasingly rely on social media to communicate with their constituents and other members of the public in real time. However, despite their increased use, little is known about the composition of members' audiences in these online spaces. We address these questions using a panel of Twitter users linked to their congressional district of residence through administrative data. We provide evidence that Twitter users who followed their own \u2026","f":"","th":1},{"t":"Machine Learning for Experiments in the Social Sciences","h":"Machine Learning for Experiments","a":["Jon Green","Mark H. White II"],"v":"Cambridge University Press, Elements Series in Experimental Political Science","y":"2023","w":false,"u":"https://www.cambridge.org/core/elements/abs/machine-learning-for-experiments-in-the-social-sciences/7B7CD20CC383247157A36FBCBE64158B","s":"A practical introduction to machine learning for readers who are familiar with experiments.","ab":"Causal inference and machine learning are typically introduced in the social sciences separately as theoretically distinct methodological traditions. However, applications of machine learning in causal inference are increasingly prevalent. This Element provides theoretical and practical introductions to machine learning for social scientists interested in applying such methods to experimental data. We show how machine learning can be useful for conducting robust causal inference and provide a theoretical foundation researchers can \u2026","f":"","th":2},{"t":"Something to Run For: Stated Motives as Indicators of Candidate Emergence","h":"Something to Run For","a":["Jon Green","Meredith Conroy","Ciera Hammond"],"v":"Political Behavior","y":"2023","w":false,"u":"https://link.springer.com/article/10.1007/s11109-023-09872-z","s":"Finds that prospective candidates for state and local office who articulated their interest in localized and goal-congruent terms were likelier to actually run for office than those who articulated their interest in more general or nationalized terms.","ab":"Patterns in candidate emergence affect who voters can choose from, and thus the quality of representative democracy. Despite extensive work considering factors that contribute to political ambition and factors that contribute to candidate emergence separately, we know less about the transition from the former to the latter. We investigate the role of motives using a novel dataset of over 10,000 open-ended statements of interest collected by Run for Something, a \u2026","f":"","th":1},{"t":"Users choose to engage with more partisan news than they are exposed to on Google Search","h":"Partisan news on Google Search","a":["Ronald E. Robertson","Jon Green","Damian Ruck","Katherine Ognyanova","Christo Wilson","David Lazer"],"v":"Nature","y":"2023","w":false,"u":"https://www.nature.com/articles/s41586-023-06078-5","s":"Finds limited evidence that users' search results systematically differ by user partisanship, but stronger evidence that users' engagement with search results does.","ab":"If popular online platforms systematically expose their users to partisan and unreliable news, they could potentially contribute to societal issues such as rising political polarization. This concern is central to the \u2018echo chamber\u2019 and \u2018filter bubble\u2019 debates, which critique the roles that user choice and algorithmic curation play in guiding users to different online information sources. These roles can be measured as exposure, defined as the URLs shown to users \u2026","f":"","th":0},{"t":"Categorizing Topics Versus Inferring Attitudes: A Theory and Method for Analyzing Open-ended Survey Responses","h":"Inferring attitudes from open-ended responses","a":["William Hobbs","Jon Green"],"v":"Political Analysis","y":"2024","w":false,"u":"https://www.cambridge.org/core/journals/political-analysis/article/categorizing-topics-versus-inferring-attitudes-a-theory-and-method-for-analyzing-openended-survey-responses/86230308E694A8DF24EA89FF3A451162","s":"A theory and method for inferring attitudes in open-ended survey responses and other short text documents.","ab":"Past work on closed-ended survey responses demonstrates that inferring stable political attitudes requires separating signal from noise in \u201ctop of the head\u201d answers to researchers\u2019 questions. We outline a corresponding theory of the open-ended response, in which respondents make narrow, stand-in statements to convey more abstract, general attitudes. We then present a method designed to infer those attitudes. Our approach leverages co-variation with words used relatively frequently across respondents to \u2026","f":"","th":2},{"t":"Using co-sharing to identify use of mainstream news for promoting potentially misleading narratives","h":"Mainstream news in misleading narratives","a":["Pranav Goel","Jon Green","David Lazer","Philip Resnik"],"v":"Nature Human Behavior","y":"2025","w":false,"u":"https://www.nature.com/articles/s41562-025-02223-4","s":"Uses co-sharing behavior and narrative extraction to identify cases of true information from reliable sources being strategically repurposed to promote potentially misleading narratives.","ab":"Much of the research quantifying volume and spread of online misinformation measures the construct at the source level, identifying a set of specific unreliable domains that account for a relatively small share of news consumption. This source-level dichotomy obscures the potential for users to repurpose factually true information from reliable sources to advance misleading narratives. We demonstrate this potentially far more prevalent form of misinformation by identifying articles from reliable \u2026","f":"","th":0},{"t":"Curation Bubbles","h":"","a":["Jon Green","Stefan McCabe","Sarah Shugars","Hanyu Chwe","Luke Horgan","Shuyang Cao","David Lazer"],"v":"American Political Science Review","y":"2025","w":false,"u":"https://www.cambridge.org/core/journals/american-political-science-review/article/curation-bubbles/EBEBDE88633A86DFC821FE86B7708BB3","s":"Aligning theory and measurement in political information sharing on social media.","ab":"Information on social media is characterized by networked curation processes in which users select other users from whom to receive information, and those users in turn share information that promotes their identities and interests. We argue this allows for partisan \u201ccuration bubbles\u201d of users who share and consume content with consistent appeal drawn from a variety of sources. Yet, research concerning the extent of filter bubbles, echo chambers, or other \u2026","f":"","th":0},{"t":"Meet the Press: Gendered Conversational Norms in Televised Political Discussions","h":"Meet the Press","a":["Daniel Naftel","Jon Green","Kelsey Shoub","Jared Edgerton","Mallory Wagner","Skyler Cranmer"],"v":"Journal of Politics","y":"2025","w":false,"u":"https://www.journals.uchicago.edu/doi/10.1086/732995","s":"Testing relationships between gender composition, conversational norms, and participatory equality in televised political discussions.","ab":"Televised political commentary offers a prominent venue for elites to interact with one another, modeling political talk for large numbers of viewers. When do televised discussions between political pundits reproduce or mitigate gender inequality? Extending prior work on descriptive representation and decision rules in formal deliberative settings, we examine the participatory consequences of gender composition and conversational norms on over 6,000 informal, panel-style discussions that aired on American television news \u2026","f":"","th":1},{"t":"The Rhetorical 'What Goes with What': Political Pundits and the Discursive Superstructure of Ideology in U.S. Politics","h":"The rhetorical 'what goes with what'","a":["Jon Green"],"v":"Public Opinion Quarterly","y":"2025","w":false,"u":"https://academic.oup.com/poq/advance-article-abstract/doi/10.1093/poq/nfae060/8016166","s":"Uses a sample of political pundits on Twitter to identify ideological structure in political discourse.","ab":"In his foundational essay, Philip Converse (1964) alludes to a small class of political sophisticates who are influential in the social construction and diffusion of ideological belief systems.However, despite their importance to the nature of ideology in the public at large, there is little empirical research focusing on those select few involved in this process of \u201ccreative synthesis\u201d\u2013 and work examining the rhetorical structures that cohere sets of plausibly-independent issue \u2026","f":"","th":1}],"links":[[0,1,0.307,"twitter, online, shared"],[0,4,0.318,"engagement, online, limited"],[0,6,0.306,"misinformation, promoting, claims"],[1,3,0.237,"members, representative, politically"],[1,4,0.224,"online, partisan, media"],[1,7,0.13,"media, partisan, constituent"],[1,8,0.153,"representation, composition, public"],[2,5,0.203,"survey, researchers, prevalent"],[2,6,0.101,"demonstrate, prevalent, specific"],[2,9,0.116,"robust, extent"],[3,5,0.297,"respondents, open-ended, statements"],[3,8,0.159,"contribute, work, talk"],[3,9,0.171,"issues, work, novel dataset"],[4,6,0.315,"news, sources, potentially"],[4,7,0.354,"curation, partisan, sources"],[5,6,0.116,"present, relatively, frequently"],[6,7,0.37,"information, sources, content"],[6,9,0.145,"identify, uses, account"],[8,9,0.354,"pundits, discussions, descriptive"]]}, CSS = "/* research-map styles. Everything sits under .rmap, so the map keeps its look on any page and leaves\n   the page alone. Change the colors here; theme colors are in themes.yaml. */\n.rmap { --rmap-ink: #3d4950; --rmap-muted: #636d73; --rmap-title: #0b4f6c; --rmap-link: #137595;\n  --rmap-line: rgba(11, 79, 108, .10); --rmap-mat: #e5eef2;\n  position: relative; margin: 6px 0 12px; color: var(--rmap-ink); line-height: 1.6; }\n.rmap *, .rmap *::before, .rmap *::after { box-sizing: border-box; }\n.rmap a { color: var(--rmap-link); text-decoration: none; }\n.rmap a:hover { text-decoration: underline; }\n.rmap-wrap { position: relative; }\n.rmap-svg { width: 100%; height: auto; display: block; overflow: visible; margin: 0 auto; }\n.rmap-key { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 18px; color: var(--rmap-muted); font-size: 13px; margin: 6px 0 0; }\n.rmap-views a.rmap-on { color: var(--rmap-ink); font-weight: 600; }\n.rmap-key .rmap-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--rmap-muted); border: 2px solid var(--rmap-muted); margin: 0 4px -1px 10px; }\n.rmap-key .rmap-dot:first-child { margin-left: 0; }\n.rmap-key .rmap-dot.rmap-hollow { background: #fff; }\n.rmap-link { stroke: #9aa9b1; stroke-opacity: 0; fill: none; transition: stroke-opacity .2s; }\n.rmap-node { cursor: pointer; transition: opacity .2s; outline: none; }\n.rmap-node circle { stroke-width: 2.4; transition: transform .18s ease-out; }\n.rmap-node.rmap-hot circle { transform: scale(1.6); }\n.rmap-node:focus-visible circle { stroke-width: 4; }\n.rmap-label { font-size: 13.5px; font-weight: 600; text-anchor: middle; paint-order: stroke; stroke: #fff; stroke-width: 5px; stroke-linejoin: round; transition: opacity .4s; cursor: pointer; }\n.rmap-label:hover { text-decoration: underline; text-underline-offset: 3px; }\n.rmap-halo { fill-opacity: .09; cursor: pointer; transition: fill-opacity .2s, opacity .4s; }\n.rmap-halo:hover { fill-opacity: .17; }\n.rmap-band { fill: none; stroke: #c3cdd2; stroke-opacity: .7; stroke-linecap: round; pointer-events: none; }\n.rmap-bands { transition: opacity .4s; }\n.rmap-hover { font-size: 12.5px; fill: var(--rmap-ink); paint-order: stroke; stroke: #fff; stroke-width: 4px; stroke-linejoin: round; pointer-events: none; }\n.rmap-axis { opacity: 0; transition: opacity .4s; pointer-events: none; }\n.rmap-axis line { stroke: var(--rmap-line); }\n.rmap-axis .rmap-lane { font-size: 12.5px; font-weight: 600; text-anchor: end; dominant-baseline: middle; }\n.rmap-axis .rmap-year { font-size: 12px; fill: var(--rmap-muted); text-anchor: middle; }\n.rmap-axis .rmap-lane-top { text-anchor: middle; dominant-baseline: auto; font-size: 12.5px; }\n.rmap-axis .rmap-year-side { text-anchor: end; }\n/* pointing at a dot, or showing one theme, dims the rest */\n.rmap-svg.rmap-dim .rmap-bands { opacity: .25; }\n.rmap-svg.rmap-dim .rmap-halo { opacity: .5; }\n.rmap-svg.rmap-dim .rmap-node { opacity: .2; }\n.rmap-svg.rmap-dim .rmap-node.rmap-on { opacity: 1; }\n.rmap-svg.rmap-dim .rmap-link.rmap-on { stroke-opacity: .85; stroke: #56656d; }\n.rmap-svg.rmap-dim .rmap-label { opacity: .35; }\n.rmap-svg.rmap-dim .rmap-label.rmap-on { opacity: 1; }\n/* the timeline hides the bubbles, bands and theme names */\n.rmap-svg.rmap-time .rmap-halos, .rmap-svg.rmap-time .rmap-bands { opacity: 0; pointer-events: none; }\n.rmap-svg.rmap-time .rmap-axis { opacity: 1; }\n.rmap-svg.rmap-time .rmap-label, .rmap-svg.rmap-time.rmap-dim .rmap-label { opacity: 0; pointer-events: none; }\n/* the card */\n.rmap-pop { position: absolute; z-index: 5; width: 540px; max-width: 100%; background: rgba(255,255,255,.78);\n  -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px); border: 1px solid #d3dee3; border-radius: 8px;\n  box-shadow: 0 8px 28px rgba(11, 79, 108, .16); padding: 20px 22px 16px; font-size: 15px; line-height: 1.6; }\n.rmap-pop[hidden] { display: none; }\n.rmap-pop .rmap-x { position: absolute; top: 6px; right: 8px; border: 0; background: none; font-size: 24px; line-height: 1; color: var(--rmap-muted); cursor: pointer; padding: 4px; }\n.rmap-pop .rmap-head { display: grid; grid-template-columns: 180px 1fr; gap: 18px; align-items: start; padding-right: 14px; }\n.rmap-pop .rmap-head:not(:has(img)) { grid-template-columns: 1fr; }\n.rmap-pop img { width: 180px; height: 180px; object-fit: contain; background: var(--rmap-mat); border-radius: 4px; }\n.rmap-pop .rmap-tag { display: block; font-size: 13px; margin-bottom: 2px; font-weight: 600; }\n.rmap-pop .rmap-t { display: block; font-weight: 600; font-size: 18px; color: var(--rmap-title); line-height: 1.35; margin: 1px 0 6px; }\n.rmap-pop .rmap-au, .rmap-pop .rmap-ve { color: var(--rmap-muted); font-size: 14px; }\n.rmap-pop .rmap-s { margin: 14px 0 0; }\n.rmap-pop .rmap-ab { margin: 14px 0 0; color: var(--rmap-muted); font-size: 14px; }\n.rmap-pop .rmap-go { margin: 12px 0 0; font-weight: 600; }\n@media (prefers-reduced-motion: reduce) { .rmap-node circle { transition: none; } }\n/* narrow screens: a smaller card, the picture above the text */\n@media (max-width: 640px) {\n  .rmap-pop { padding: 14px 16px 12px; font-size: 14px; line-height: 1.5; }\n  .rmap-pop .rmap-head { grid-template-columns: 1fr; }\n  .rmap-pop img { width: 100%; height: 140px; }\n  .rmap-pop .rmap-t { font-size: 16.5px; }\n}\n";
  if (!D) return;
  var script = document.currentScript;
  // images sit next to this file, wherever the page that shows the map is
  var here = script && script.src ? script.src.replace(/[^\/]*([?#].*)?$/, "") : "";

  // the map goes into the first empty <div data-research-map></div> on the page; without one, where
  // this script sits in the page, or at the end of the page if the script sits in <head>
  var draw = function (box) {
    box.dataset.rmapDone = "1";
    box.classList.add("rmap");
    if (!document.getElementById("rmap-style")) {
      var st = document.createElement("style");
      st.id = "rmap-style"; st.textContent = CSS;
      document.head.appendChild(st);
    }

    var T = D.themes, R = 8, NS = "http://www.w3.org/2000/svg", cur = {};
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var safeUrl = function (u) {  // only web, mail and same-site addresses
      if (!u) return "";
      try { var p = new URL(u, location.href).protocol; } catch (e) { return ""; }
      return p === "http:" || p === "https:" || p === "mailto:" ? u : "";
    };
    var el = function (tag, attrs, parent) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(e);
      return e;
    };
    var short = function (t) { return t.split(/[:?]/)[0]; };
    // touch screens: a dot is smaller than a fingertip, so a tap opens the nearest dot within reach, and
    // the fake hover a browser sends after a tap is ignored
    var lastTouch = 0, touchy = navigator.maxTouchPoints > 0;
    document.addEventListener("touchstart", function () { lastTouch = Date.now(); }, { passive: true, capture: true });
    var fromTouch = function () { return Date.now() - lastTouch < 900; };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && cur.esc) cur.esc(); });
    document.addEventListener("click", function (e) { if (cur.outside && !box.contains(e.target)) cur.outside(); });

    var render = function (mode) {
      var L = D.layouts[mode], W = L.W, H = L.H;

      var count = T.map(function () { return 0; });
      var P = D.papers.map(function (f) {
        count[f.th]++;
        return { f: f, theme: f.th, nb: {} };
      });
      P.forEach(function (p, i) { p.m = L.map[i]; p.tm = L.time[i]; p.x = p.m[0]; p.y = p.m[1]; });

      box.innerHTML =
        '<div class="rmap-wrap"><svg class="rmap-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Map of ' + P.length + ' papers, grouped by theme"></svg>' +
        '<div class="rmap-pop" role="dialog" aria-label="Paper details" hidden></div></div>' +
        '<p class="rmap-key"><span class="rmap-k"><i class="rmap-dot"></i>Published <i class="rmap-dot rmap-hollow"></i>Working paper</span>' +
        '<span class="rmap-views"><a href="#" data-mv="map" class="rmap-on">Map</a> \u00b7 <a href="#" data-mv="time">Timeline</a></span></p>';
      var svg = box.querySelector("svg"), pop = box.querySelector(".rmap-pop"), wrap = box.querySelector(".rmap-wrap");
      svg.style.maxWidth = Math.round(W * 1.3) + "px";  // a small map is not blown up past 1.3 times its size

      var byLine = function (f) {
        return f.a.map(function (a) { return a === D.owner ? "<b>" + esc(a) + "</b>" : esc(a); }).join(", ");
      };
      var yearOf = function (f) { return f.y && f.v.toLowerCase().indexOf(String(f.y).toLowerCase()) < 0 ? (f.v ? ", " : "") + esc(f.y) : ""; };

      // timeline scaffolding. Wide: a lane per theme (names in the left margin), years along the bottom.
      // Tall: a column per theme (names on top), years down the left side.
      var A = L.axis, span = Math.max(A.y1 - A.y0, 1), every = span > 12 ? 2 : 1;
      var axis = el("g", { class: "rmap-axis" }, svg);
      if (A.tall) {
        T.forEach(function (t, i) {
          if (i) el("line", { x1: A.left + i * A.colw, x2: A.left + i * A.colw, y1: 4, y2: L.Ht - 4 }, axis);
          var e = el("text", { x: A.left + (i + .5) * A.colw, y: 16, style: "fill:" + t.color + ";font-size:" + A.fs + "px", class: "rmap-lane rmap-lane-top" }, axis);
          A.names[i].forEach(function (s, j) { el("tspan", { x: A.left + (i + .5) * A.colw, dy: j ? Math.round(A.fs * 1.2) : 0 }, e).textContent = s; });
        });
        el("line", { x1: 4, x2: W - 4, y1: A.top - 6, y2: A.top - 6 }, axis);
        for (var y = A.y0; y <= A.y1; y++) if ((y - A.y0) % every === 0 || y === A.y1)
          el("text", { x: A.left - 8, y: A.top + (y - A.y0 + .5) * A.yh + 4, class: "rmap-year rmap-year-side" }, axis).textContent = y;
      } else {
        var xOf = function (y) { return A.y1 > A.y0 ? A.left + (y - A.y0) / span * (W - A.left - A.right) : (A.left + W - A.right) / 2; };
        T.forEach(function (t, i) {
          el("line", { x1: 8, x2: W - 8, y1: A.top + i * A.lane, y2: A.top + i * A.lane }, axis);
          el("text", { x: A.left - 30, y: A.top + (i + .5) * A.lane + 8, style: "fill:" + t.color, class: "rmap-lane" }, axis).textContent = t.name;
        });
        el("line", { x1: 8, x2: W - 8, y1: A.top + T.length * A.lane, y2: A.top + T.length * A.lane }, axis);
        for (var y = A.y0; y <= A.y1; y++) if ((y - A.y0) % every === 0 || y === A.y1) el("text", { x: xOf(y), y: L.Ht - 18, class: "rmap-year" }, axis).textContent = y;
      }

      var haloG = el("g", { class: "rmap-halos" }, svg), bandG = el("g", { class: "rmap-bands" }, svg);
      var linkG = el("g", {}, svg), labelG = el("g", {}, svg), nodeG = el("g", {}, svg), hoverG = el("g", {}, svg);

      var tapNearest = function (ev) {
        var m = svg.getScreenCTM(); if (!m) return false;
        var pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
        var best = -1, bd = (R * 3.2) * (R * 3.2);
        P.forEach(function (p, j) { var dx = p.x - pt.x, dy = p.y - pt.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = j; } });
        if (best < 0) return false;
        if (pinned === best) closePop(); else openPop(best);
        return true;
      };

      // a click on a bubble or a theme name shows only that theme; a second click shows all again
      var themeOn = null;
      var showTheme = function (k) {
        closePop();
        themeOn = themeOn === k ? null : k;
        svg.classList.toggle("rmap-dim", themeOn !== null);
        P.forEach(function (p) { p.g.classList.toggle("rmap-on", p.theme === themeOn); });
        labels.forEach(function (e, j) { e.classList.toggle("rmap-on", j === themeOn); });
      };
      L.halos.forEach(function (h, k) {
        var c = el("circle", { class: "rmap-halo", cx: h.x, cy: h.y, r: h.r, style: "fill:" + T[k].color }, haloG);
        el("title", {}, c).textContent = T[k].name + ": " + count[k] + (count[k] === 1 ? " paper" : " papers");
        c.addEventListener("click", function (ev) {
          ev.stopPropagation();
          if (touchy && fromTouch() && tapNearest(ev)) return;
          showTheme(k);
        });
      });
      // one soft band per pair of linked themes, thicker for more links; paper-to-paper lines show only for
      // the paper you point at
      var pair = {};
      D.links.forEach(function (l) {
        var a = P[l[0]], b = P[l[1]];
        if (a.theme === b.theme) return;
        var k = Math.min(a.theme, b.theme) + "-" + Math.max(a.theme, b.theme);
        pair[k] = (pair[k] || 0) + 1;
      });
      Object.keys(pair).forEach(function (k) {
        var ab = k.split("-").map(Number), h1 = L.halos[ab[0]], h2 = L.halos[ab[1]];
        var dx = h2.x - h1.x, dy = h2.y - h1.y, d = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / d, uy = dy / d;
        var x1 = h1.x + ux * h1.r, y1 = h1.y + uy * h1.r, x2 = h2.x - ux * h2.r, y2 = h2.y - uy * h2.r;
        var bend = 0.12 * (d - h1.r - h2.r), cx = (x1 + x2) / 2 - uy * bend, cy = (y1 + y2) / 2 + ux * bend;
        el("path", { class: "rmap-band", d: "M" + x1 + "," + y1 + " Q" + cx + "," + cy + " " + x2 + "," + y2,
                     "stroke-width": Math.min(1 + 1.1 * pair[k], 14) }, bandG);
      });
      var labels = T.map(function (t, k) {
        var lb = L.labels[k], lines = lb.lines || [t.name], size = lb.size || 13.5, an = lb.anchor || "middle";
        var wd = Math.max.apply(null, lines.map(function (s) { return s.length; })) * size * 0.56;
        var lo = an === "start" ? 6 : an === "end" ? wd + 6 : wd / 2 + 6, hi = an === "start" ? W - wd - 6 : an === "end" ? W - 6 : W - wd / 2 - 6;
        var x = Math.min(Math.max(lb.x, lo), hi);
        var e = el("text", { class: "rmap-label", x: x, y: lb.y, style: "fill:" + t.color }, labelG);
        e.style.fontSize = size + "px";
        e.style.textAnchor = an;
        lines.forEach(function (s, i) { el("tspan", { x: x, dy: i ? size * 1.15 : 0 }, e).textContent = s; });
        e.addEventListener("click", function (ev) { ev.stopPropagation(); showTheme(k); });
        return e;
      });

      var pinned = null, links = [];
      P.forEach(function (p, i) {
        var c = T[p.theme].color;
        var g = el("g", { class: "rmap-node", transform: "translate(" + p.x + "," + p.y + ")", tabindex: 0, role: "button",
                          "aria-label": p.f.t + (p.f.y ? " (" + p.f.y + ")" : "") }, nodeG);
        el("circle", { r: R, style: "fill:" + (p.f.w ? "#fff" : c) + ";stroke:" + c }, g);  // inline, so the host page's CSS cannot recolor it
        // hover: the title at once; the card only on a click or tap
        g.addEventListener("mouseenter", function () {
          if (fromTouch()) return;
          if (pinned === null && themeOn === null) focus(i); else hoverLabel(p);
          nudge(i);
        });
        g.addEventListener("mouseleave", function () {
          if (fromTouch()) return;
          nudge(null);
          if (pinned === null && themeOn === null) unfocus(); else hoverG.textContent = "";
        });
        var toggle = function () { if (pinned === i) closePop(); else openPop(i); };
        g.addEventListener("click", function (ev) { ev.stopPropagation(); toggle(); });
        g.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggle(); } });
        p.g = g;
      });
      svg.addEventListener("click", function (ev) {
        if (touchy && fromTouch() && tapNearest(ev)) return;
        if (pinned !== null) closePop(); else if (themeOn !== null) showTheme(themeOn);
      });
      cur.esc = function () { if (pinned !== null) closePop(); else if (themeOn !== null) showTheme(themeOn); };
      cur.outside = function () { if (pinned !== null) closePop(); };

      D.links.forEach(function (l) {
        var a = l[0], b = l[1];
        var e = el("line", { class: "rmap-link", "stroke-width": 0.6 + 5 * l[2] }, linkG);
        P[a].nb[b] = l[3]; P[b].nb[a] = l[3];
        links.push({ a: a, b: b, e: e });
      });
      var place = function () {
        P.forEach(function (p) { p.g.setAttribute("transform", "translate(" + (p.x + p.dx) + "," + (p.y + p.dy) + ")"); });
        links.forEach(function (l) {
          var a = P[l.a], b = P[l.b];
          l.e.setAttribute("x1", a.x + a.dx); l.e.setAttribute("y1", a.y + a.dy);
          l.e.setAttribute("x2", b.x + b.dx); l.e.setAttribute("y2", b.y + b.dy);
        });
      };

      // the dots drift a little away from the pointer as it moves through them; a hovered dot grows and its
      // neighbours step aside; all settle back when the pointer leaves
      var GROW = 1.6, PUSH = 9, REACH = 46, DRIFT = 5, FIELD = 60, hot = null;
      var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      P.forEach(function (p) { p.dx = p.dy = p.tx = p.ty = 0; });
      var easing = false;
      var ease = function () {
        var moving = false;
        P.forEach(function (p) {
          p.dx += (p.tx - p.dx) * 0.14; p.dy += (p.ty - p.dy) * 0.14;
          if (Math.abs(p.tx - p.dx) > 0.05 || Math.abs(p.ty - p.dy) > 0.05) moving = true; else { p.dx = p.tx; p.dy = p.ty; }
        });
        place();
        easing = moving;
        if (moving) requestAnimationFrame(ease);
      };
      var kick = function () { if (!easing) { easing = true; requestAnimationFrame(ease); } };
      // a dot drifts away from the pointer, most at a third of FIELD and not at all right under it, so a dot
      // never slips away from the pointer that reaches for it
      var drift = function (mx, my) {
        if (still || hot !== null) return;
        P.forEach(function (q) {
          q.tx = q.ty = 0;
          if (mx === null) return;
          var ex = q.x - mx, ey = q.y - my, d = Math.sqrt(ex * ex + ey * ey) || 1;
          if (d >= FIELD) return;
          var u = d / FIELD, f = DRIFT * 6.75 * u * (1 - u) * (1 - u);
          q.tx = ex / d * f; q.ty = ey / d * f;
        });
        kick();
      };
      svg.addEventListener("mousemove", function (ev) {
        var m = svg.getScreenCTM();
        if (!m) return;
        var pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
        drift(pt.x, pt.y);
      });
      svg.addEventListener("mouseleave", function () { drift(null, null); });
      var nudge = function (i) {
        hot = i;
        P.forEach(function (q, j) {
          q.g.classList.toggle("rmap-hot", j === i);
          q.tx = q.ty = 0;
          if (i === null || j === i || still) return;
          var ex = q.x - P[i].x, ey = q.y - P[i].y, d = Math.sqrt(ex * ex + ey * ey) || 1;
          if (d >= REACH) return;
          var f = PUSH * (1 - d / REACH) * (1 - d / REACH) + (d < R * GROW + R ? R * GROW + R + 2 - d : 0);
          q.tx = ex / d * f; q.ty = ey / d * f;
        });
        kick();
      };

      var hoverLabel = function (p) {
        hoverG.textContent = "";
        var s = p.f.h || short(p.f.t);  // a long title's short handle (papers.yaml, handle:)
        var t = el("text", { class: "rmap-hover", x: p.x, y: p.y - R * GROW - 5, "text-anchor": "middle" }, hoverG);
        t.textContent = s.length > 60 ? s.slice(0, 58) + "\u2026" : s;
        // keep it inside the box: shorten it if it is wider than the box, then slide it in from the edge
        var w = t.getComputedTextLength ? t.getComputedTextLength() : 0;
        while (w > W - 8 && s.length > 8) { s = s.slice(0, Math.floor(s.length * (W - 8) / w) - 1); t.textContent = s + "\u2026"; w = t.getComputedTextLength(); }
        if (w) t.setAttribute("x", Math.min(Math.max(p.x, w / 2 + 4), W - w / 2 - 4));
      };
      var focus = function (i) {
        var p = P[i];
        svg.classList.add("rmap-dim");
        P.forEach(function (q, j) { q.g.classList.toggle("rmap-on", j === i || p.nb[j] !== undefined); });
        links.forEach(function (l) { l.e.classList.toggle("rmap-on", l.a === i || l.b === i); });
        hoverLabel(p);
      };
      var unfocus = function () {
        hoverG.textContent = "";
        svg.classList.remove("rmap-dim");
        P.forEach(function (p) { p.g.classList.remove("rmap-on"); });
        links.forEach(function (l) { l.e.classList.remove("rmap-on"); });
      };

      // the card: opens beside the dot, inside the map's box, never over the dot
      var openPop = function (i) {
        var p = P[i], f = p.f, th = T[p.theme], u = safeUrl(f.u), img = safeUrl(f.f);
        if (themeOn !== null) { themeOn = null; labels.forEach(function (e) { e.classList.remove("rmap-on"); }); }
        pinned = i; focus(i);
        pop.innerHTML =
          '<button type="button" class="rmap-x" aria-label="Close">\u00d7</button>' +
          '<div class="rmap-head">' + (img ? '<img src="' + esc(/^(https?:|\/)/i.test(img) ? img : here + img) + '" alt="">' : "") +
          '<div><span class="rmap-tag" style="color:' + esc(th.color) + '">' + esc(th.name) + "</span>" +
          (u ? '<a class="rmap-t" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(f.t) + "</a>" : '<span class="rmap-t">' + esc(f.t) + "</span>") +
          '<div class="rmap-au">' + byLine(f) + '</div><div class="rmap-ve"><em>' + esc(f.v) + "</em>" + yearOf(f) + "</div></div></div>" +
          (f.s ? '<p class="rmap-s">' + esc(f.s) + "</p>" : f.ab ? '<p class="rmap-ab">' + esc(f.ab) + "</p>" : "") +
          (u ? '<p class="rmap-go"><a href="' + esc(u) + '" target="_blank" rel="noopener">Read the paper \u2197</a></p>' : "");
        pop.hidden = false;
        pop.querySelector(".rmap-x").addEventListener("click", function (e) { e.stopPropagation(); closePop(); });
        placePop(p);
      };
      pop.addEventListener("click", function (e) { e.stopPropagation(); });
      var placePop = function (p) {
        var r = svg.getBoundingClientRect(), w = wrap.getBoundingClientRect(), k = r.width / W;
        var x = r.left - w.left + (p.x + p.dx) * k, y = r.top - w.top + (p.y + p.dy) * k, pw = pop.offsetWidth, ph = pop.offsetHeight, gap = R * k + 14;
        // beside the dot if a side has room; otherwise above or below it
        var side = x + gap + pw <= w.width ? x + gap : x - gap - pw >= 0 ? x - gap - pw : null, top;
        if (side !== null) top = Math.max(0, Math.min(y - 40, w.height - ph));
        else {
          side = Math.max(0, Math.min(x - pw / 2, w.width - pw));
          var dn = y + R * GROW * k + 10, up = y - (R * GROW * k + 24) - ph;
          top = dn + ph <= w.height || up < 0 && w.height - y >= y ? dn : up;
        }
        pop.style.left = side + "px";
        pop.style.top = top + "px";
      };
      var closePop = function () { pinned = null; pop.hidden = true; unfocus(); };

      // Map / Timeline
      var animate = function (to, done) {
        var from = P.map(function (p) { return [p.x, p.y]; }), t0 = performance.now(), dur = still ? 1 : 650;
        var step = function (now) {
          var u = Math.min(1, (now - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          P.forEach(function (p, i) { p.x = from[i][0] + (to[i][0] - from[i][0]) * e; p.y = from[i][1] + (to[i][1] - from[i][1]) * e; });
          place();
          if (u < 1) requestAnimationFrame(step); else if (done) done();
        };
        requestAnimationFrame(step);
      };
      // the map and the timeline may differ in height: grow the box before the dots move, shrink it after
      var setH = function (h) { svg.setAttribute("viewBox", "0 0 " + W + " " + h); };
      box.querySelectorAll("[data-mv]").forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          box.querySelectorAll("[data-mv]").forEach(function (b) { b.classList.toggle("rmap-on", b === a); });
          closePop(); nudge(null);
          if (themeOn !== null) showTheme(themeOn);
          var time = a.dataset.mv === "time";
          svg.classList.toggle("rmap-time", time);
          var h = time ? L.Ht : L.H, now = +svg.getAttribute("viewBox").split(" ")[3];
          if (h > now) setH(h);
          animate(P.map(function (p) { return time ? p.tm : p.m; }), function () { setH(h); });
        });
      });
      place();
    };

    // a narrow box (a phone, or a narrow column) gets the tall layout; redraw when the width crosses over.
    // The switch point moves 20 px away from the current layout, so a scrollbar that comes and goes with
    // the new layout cannot flip it back and forth.
    var mode = null;
    var fit = function () {
      var w = box.clientWidth, cut = mode === "wide" ? 580 : mode === "tall" ? 620 : 600;
      var m = w && w < cut ? "tall" : "wide";
      if (m !== mode) { mode = m; render(m); }
    };
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(box); else window.addEventListener("resize", fit);
  };
  var slot = function () {
    var s = document.querySelectorAll("[data-research-map]");
    for (var i = 0; i < s.length; i++) if (!s[i].dataset.rmapDone) return s[i];
    return null;
  };
  if (script && document.body && document.body.contains(script)) {
    var b = slot();
    if (!b) { b = document.createElement("div"); script.parentNode.insertBefore(b, script); }
    draw(b);
  } else {
    var later = function () {
      var b = slot();
      if (!b) { b = document.createElement("div"); document.body.appendChild(b); }
      draw(b);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", later); else later();
  }
})();
