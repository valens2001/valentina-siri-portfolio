/* =========================================================
   CONTENIDO DEL PORTFOLIO — Valentina Siri
   Acá se cambian todos los textos, trabajos, proyectos y datos.
   Ver LEEME.md para instrucciones paso a paso.
   ========================================================= */


/* Interface text in both languages */
const UI = {
  en: {navGd:"Graphic Design", navMv:"Motion & Video Editing", navAbout:"About me", next:"Next project", more:"See more", seeProject:"See project", start:"Start", services:"Services", myWork:"My work", navContact:"Contact", featured:"Featured projects", seeAll:"See all", work:"Work", watch:"Watch video ↗︎", close:"Close", all:"All", credit:"[Created by]", together:"Let's work together!",
       lAbout:"About", lExp:"Experience", lEdu:"Education", lCourses:"Courses", lTools:"Tools", lLang:"Languages", present:"Present"},
  es: {navGd:"Diseño Gráfico", navMv:"Motion & Edición de Video", navAbout:"Sobre mí", next:"Siguiente proyecto", more:"Ver más", seeProject:"Ver proyecto", start:"Comenzar", services:"Servicios", myWork:"Mi trabajo", navContact:"Contacto", featured:"Proyectos destacados", seeAll:"Ver todos", work:"Trabajos", watch:"Ver video ↗︎", close:"Cerrar", all:"Todo", credit:"[Creado por]", together:"¡Trabajemos juntos!",
       lAbout:"Sobre mí", lExp:"Experiencia", lEdu:"Estudios", lCourses:"Cursos", lTools:"Herramientas", lLang:"Idiomas", present:"Actualidad"}
};

const BIO = {
  en: ["Hi! I'm Valen, a graphic designer who graduated from the University of Buenos Aires (FADU). I'm currently based in Buenos Aires, Argentina.",
       "I love turning my ideas into high-impact designs that combine design, motion, and marketing and communication strategies to give the brands I work with unique content with intention and personality.",
       "Enjoy exploring my work!"],
  es: ["¡Hola! Soy Valen, diseñadora gráfica egresada de la Universidad de Buenos Aires (FADU). Actualmente vivo en Buenos Aires, Argentina.",
       "Lo que más me gusta es poder transformar mis ideas en diseños impactantes que combinen diseño, animación y estrategias de marketing y comunicación para poder darle a las marcas con las que trabajo contenido único con intención y personalidad.",
       "¡Espero que disfrutes mi trabajo!"]
};

/* Experience, newest first. Leave a field "" to hide it. end:null = Present */
const EXPERIENCE = [
  {co:"Folklore Haus", role:{en:"Multimedia Designer", es:"Diseñadora Multimedia"}, start:{en:"2024", es:"2024"}, end:null},
  {co:"Franki App", role:{en:"Graphic Designer", es:"Diseñadora Gráfica"}, start:{en:"Sep 2024", es:"Sept. 2024"}, end:{en:"May 2026", es:"Mayo 2026"}},
  {co:"Milenials Medical Center", role:{en:"Graphic Designer", es:"Diseñadora Gráfica"}, start:{en:"Jul 2023", es:"Jul. 2023"}, end:{en:"Feb 2025", es:"Feb. 2025"}},
  {co:"Freelance", role:{en:"Graphic & Motion Designer", es:"Diseñadora Gráfica y Motion"}, start:{en:"Mar 2023", es:"Mar. 2023"}, end:null},
];
const EDUCATION = [
  {school:"Universidad de Buenos Aires — FADU", what:{en:"Graphic Design", es:"Diseño Gráfico"}, when:{en:"2020 – 2026", es:"2020 – 2026"}},
];
const COURSES = [
  {name:{en:"Photoshop & Illustrator", es:"Photoshop e Illustrator"}, by:"Coderhouse", when:{en:"Dec 2021", es:"Dic. 2021"}},
  {name:{en:"Community Manager & Advertising", es:"Community Manager & Publicidad"}, by:"Coderhouse", when:{en:"Oct 2021", es:"Oct. 2021"}},
];
const TOOLS = ["Adobe Illustrator","Adobe Photoshop","Adobe After Effects","CapCut","Figma","Blender","Higgsfield","Claude"];
const LANGS = [{name:{en:"Spanish", es:"Español"}, level:{en:"Native", es:"Nativo"}}, {name:{en:"English", es:"Inglés"}, level:{en:"Full professional proficiency", es:"Competencia profesional completa"}}];

/* Work. d = discipline (gd | mv), f = filter keys, vid = the Adobe video id (played in a pop-up), ar = shape of the preview in the grid
   (videos: 4/5 or 1/1; design: 4/3, 16/10 or 1/1; the picture is cropped to fit).
   For a video, add mp4:"video/name.mp4" and it plays muted and looping in the grid. */
const WORKS = [
  {t:"YAFU", s:{en:"Creative direction / Visual identity / AI Content Creation", es:"Dirección creativa / Identidad visual / Contenido con IA"}, img:"yafu", d:"gd", f:["branding"], ar:"4/3", sv:["identity","graphic","ai"], url:"#p-yafu"},
  {t:"heytruffle - AD", s:{en:"AI video", es:"Video con IA"}, img:"v-ai1", local:"ai-1.mp4", lw:1280, lh:720, d:"mv", f:["ai"], ar:"1280/720", sv:["ai","video"], url:"#p-v-ai1", v:1},
  {t:"Crudda Bars", s:{en:"Social Media / Visual identity / Video editing / Creative direction", es:"Redes sociales / Identidad visual / Edición de videos / Dirección creativa"}, img:"crudda", d:"gd", f:["social","print"], ar:"1/1", sv:["identity","graphic","motion","video","ai"], url:"#p-crudda"},
  {t:"Fardo AI - Hub Animation", s:{en:"Motion graphics", es:"Motion graphics"}, img:"v-mg1", local:"mg-1.mp4", lw:1280, lh:720, d:"mv", f:["motion"], ar:"1280/720", sv:["motion","video"], url:"#p-v-mg1", v:1},
  {t:"heytruffle - Halloween", s:{en:"AI video", es:"Video con IA"}, img:"v-ai2", local:"ai-2.mp4", lw:720, lh:1280, d:"mv", f:["ai"], ar:"720/1280", sv:["ai","video"], url:"#p-v-ai2", v:1},
  {t:"Heytruffle", s:{en:"Creative direction / Social Media / AI Content Creation / Video editing", es:"Dirección creativa / Redes sociales / Contenido con IA / Edición de video"}, img:"heytruffle", d:"gd", f:["branding","social"], ar:"16/10", sv:["ai","video","motion","graphic"], url:"#p-heytruffle"},
  {t:"Seek - Pauta", s:{en:"Social media video", es:"Video para redes"}, img:"v-so2", local:"ed-1.mp4", lw:720, lh:1280, d:"mv", f:["social"], ar:"720/1280", sv:["video"], url:"#p-v-so2", v:1},
  {t:"Franki", s:{en:"Social media / Motion Graphics / Email Design", es:"Redes sociales / Motion graphics / Diseño de emails"}, img:"franki", d:"gd", f:["social","branding","print"], ar:"4/3", sv:["graphic","motion"], url:"#p-franki"},
  {t:"Folklore Haus - Social Media", s:{en:"Motion graphics", es:"Motion graphics"}, img:"v-mg2", local:"mg-2.mp4", lw:1280, lh:720, d:"mv", f:["motion"], ar:"1280/720", sv:["motion","video"], url:"#p-v-mg2", v:1},
  {t:"Much Music - Institucional Video", s:{en:"Motion graphics", es:"Motion graphics"}, img:"v-mg3", local:"mg-3.mp4", lw:1280, lh:720, d:"mv", f:["motion"], ar:"1280/720", sv:["motion"], url:"#p-v-mg3", v:1},
  {t:"LODGE - Social Media", s:{en:"AI video", es:"Video con IA"}, img:"v-ai3", local:"ai-3.mp4", lw:720, lh:1280, d:"mv", f:["ai"], ar:"720/1280", sv:["ai","video"], url:"#p-v-ai3", v:1},
  {t:"Nexus", s:{en:"Typography design / Motion Graphics", es:"Diseño tipográfico / Motion graphics"}, img:"nexus", mp4:"img/p/nexus/1-anim.mp4", d:"gd", f:["personal"], ar:"16/10", sv:["personal","motion"], url:"#p-nexus"},
  {t:"Dosel", s:{en:"Board game design / Creative direction", es:"Diseño de juego de mesa / Dirección creativa"}, img:"dosel", d:"gd", f:["print","personal"], ar:"1/1", sv:["personal","identity","graphic"], url:"#p-dosel"},
  {t:"Fardo AI - Social Media", s:{en:"Social media video", es:"Video para redes"}, img:"v-so1", local:"ed-5.mp4", lw:1280, lh:720, d:"mv", f:["social"], ar:"1280/720", sv:["video"], url:"#p-v-so1", v:1},
  {t:"YAFU - Campaña Mundial 2026", s:{en:"AI video", es:"Video con IA"}, img:"v-ai4", local:"ai-4.mp4", lw:720, lh:1280, d:"mv", f:["ai"], ar:"720/1280", sv:["ai","video"], url:"#p-v-ai4", v:1},
  {t:"Cineclub", s:{en:"Editorial design / Typography", es:"Diseño editorial / Tipografía"}, img:"cineclub", d:"gd", f:["print","personal"], ar:"4/3", sv:["personal","graphic"], url:"#p-cineclub"},
  {t:"heytruffle - Tiktok content", s:{en:"Social media video", es:"Video para redes"}, img:"v-so4", local:"ed-3.mp4", lw:720, lh:1280, d:"mv", f:["social"], ar:"720/1280", sv:["video"], url:"#p-v-so4", v:1},
  {t:"Folklore Haus - Social Media", s:{en:"Social media video", es:"Video para redes"}, img:"v-so5", local:"ed-2.mp4", lw:720, lh:1280, d:"mv", f:["social"], ar:"720/1280", sv:["video"], url:"#p-v-so5", v:1},
  {t:"Fardo AI - Social Media", s:{en:"Social media video", es:"Video para redes"}, img:"v-ed4", local:"ed-4.mp4", lw:720, lh:1280, d:"mv", f:["social"], ar:"720/1280", sv:["video"], url:"#p-v-ed4", v:1},
  {t:"Folklore Haus - Spotify Wrapped", s:{en:"Social media video", es:"Video para redes"}, img:"v-ed6", local:"ed-6.mp4", lw:1280, lh:720, d:"mv", f:["social"], ar:"1280/720", sv:["video"], url:"#p-v-ed6", v:1},
];
/* ---- Home ----
   Pictures live in img/home/. gallery = the opening wall of pictures ([file, width, height]).
   gallery: the opening pictures (img/home/gal/<project>-<n>.jpg); the part of the name before "-" says which project it is,
     so two pictures of the same project never sit side by side.
   hero: / starts a new line (start a line with # to set it in the bold sans); *word* is in italics;
     word_word keeps two words together. [heart] puts that keyboard key (img/keys/heart.png) between the words;
     [ai+ps] puts the "ai" key with the "ps" key tucked under it. The longest line spans the width.
     add .back to tuck it behind the letters (word^heart.tl.back). See keys below.
   SERVICES: the list on the home page; each one opens the Work page filtered by it (works carry the same keys in sv:[...]).
   pics = the pictures that show when the mouse is over the service.
   FEATURED: the sideways gallery near the end of the home page.
     logo:"crudda" = the picture (img/logos/crudda.png) that follows the mouse over that card, in place of the cursor. */
const SERVICES = [
  {k:"identity", t:{en:"Visual identity", es:"Identidad visual"}, pics:["g21","g24","g00"]},
  {k:"video", t:{en:"Video editing", es:"Edición de videos"}, pics:["g16","g31","g40"]},
  {k:"motion", t:{en:"Motion graphics", es:"Motion graphics"}, pics:["g37","g12","g41"]},
  {k:"ai", t:{en:"AI content creation", es:"AI Content creation"}, pics:["g36","g39","g09"]},
  {k:"graphic", t:{en:"Graphic design", es:"Diseño gráfico"}, pics:["g08","g04","g15"]},
  {k:"personal", t:{en:"Personal projects", es:"Proyectos personales"}, pics:["g03","g06","g05"]},
];
/* What each service page (Work › a service) shows, in order.
   {p:"yafu"} = the project's card; link:"..." opens it somewhere else than its start
     (#p-crudda/pistacho = with the Pistachio filter on, #p-heytruffle/@ai = at its AI part).
   {vid:"v-mg1"} = a video from the Motion list (on Adobe), played right there; "See more" opens its own page.
   {loc:"v-so2"} = the same, for one whose file is here (img/p/videos/, set by local:"..." in WORKS).
   {ph:"yafu/6.jpg", t:"...", link:"..."} = a picture from a project (img/p/...) with its title and a "+"; it opens the link.
   {photos:"yafu", n:10, t:"...", link:"..."} = a carousel of img/ai/yafu/1.jpg … 10.jpg that moves on by itself,
     with arrows; the pictures and the "+" open the link.
   {v:"crudda/9-1.mp4", w, h, t, more} = a video from a project folder (img/p/...), played right there;
     "See more" goes to more:"...". */
const SERVICE_ITEMS = {
  identity: [{p:"yafu"}, {p:"crudda", link:"#p-crudda/pistacho"}],
  video: [
    {v:"heytruffle/8-2.mp4", w:720, h:1280, t:"heytruffle - Social Media", more:"#p-heytruffle/@video"},
    {loc:"v-ed4"},
    {loc:"v-ed6"},
    {loc:"v-so1"},
    {v:"heytruffle/8-1.mp4", w:720, h:1280, t:"heytruffle - Social Media", more:"#p-heytruffle/@video"},
    {v:"crudda/18-1.mp4", w:720, h:1280, t:{en:"Crudda - Pistachio Launch", es:"Crudda - Lanzamiento Pistacho"}, more:"#p-crudda/pistacho"},
    {v:"crudda/18-2.mp4", w:720, h:1280, t:"Crudda - Social Media", more:"#p-crudda/pistacho"},
    {loc:"v-so2"},
    {v:"crudda/9-1.mp4", w:720, h:1280, t:{en:"Crudda - Interviews", es:"Crudda - Entrevistas"}, more:"#p-crudda/@video"},
    {loc:"v-so5"},
    {loc:"v-so4"},
    {v:"crudda/9-2.mp4", w:720, h:1280, t:{en:"Crudda - Collaboration", es:"Crudda - Colaboración"}, more:"#p-crudda/@video"},
  ],
  motion: [
    {loc:"v-mg1"}, {v:"nexus/9.mp4", w:1280, h:720, t:"Nexus - Typography System", more:"#p-nexus"},
    {loc:"v-mg2"}, {v:"heytruffle/9.mp4", w:1276, h:718, t:"heytruffle - AD", more:"#p-heytruffle/@video"},
    {loc:"v-mg3"},
  ],
  ai: [
    {loc:"v-ai1"}, {loc:"v-ai2"}, {loc:"v-ai3"}, {loc:"v-ai4"},
    {photos:"heytruffle", n:13, t:"heytruffle - AI Photography", link:"#p-heytruffle"},
    {photos:"yafu", n:10, t:"YAFU - AI Photography", link:"#p-yafu"},
  ],
  graphic: [{p:"crudda"}, {p:"heytruffle"}, {p:"yafu"}, {p:"franki"}, {p:"dosel"}, {p:"nexus"}, {p:"cineclub"}],
  personal: [{p:"nexus"}, {p:"dosel"}, {p:"cineclub"}],
};
const HOME = {
  gallery: [["gal/crudda-1", 1138, 640], ["gal/crudda-2", 1142, 640], ["gal/crudda-3", 921, 640], ["gal/crudda-4", 1138, 640], ["gal/crudda-5", 1040, 640], ["gal/crudda-6", 1138, 640], ["gal/crudda-7", 762, 640], ["gal/crudda-8", 1216, 640], ["gal/crudda-9", 981, 640], ["gal/dosel-1", 717, 640], ["gal/dosel-2", 838, 640], ["gal/dosel-3", 1138, 640], ["gal/dosel-4", 1216, 640], ["gal/dosel-5", 671, 640], ["gal/dosel-6", 1138, 640], ["gal/franki-1", 1216, 640], ["gal/franki-2", 950, 640], ["gal/franki-3", 745, 640], ["gal/heytruffle-1", 1138, 640], ["gal/heytruffle-2", 612, 640], ["gal/heytruffle-3", 480, 640], ["gal/nexus-1", 512, 640], ["gal/nexus-2", 512, 640], ["gal/yafu-1", 1138, 640], ["gal/yafu-2", 1215, 640], ["gal/yafu-3", 697, 640], ["gal/yafu-4", 1216, 640], ["gal/yafu-5", 1215, 640]],
  hero: {en:"Hi, I'm *Valen* / and I'm a / Visual *designer*", es:"Hola, soy / *Valen*, Creativa / y *Diseñadora*"},
  heroPic: "", // a little photo above the greeting, e.g. "img/about.jpg"; empty = none
  /* the keyboard keys in the greeting (img/keys/<name>.png): size (1 = the size of the letters of its line) and how much each is turned, in degrees */
  keys: {heart:{s:1.3, r:-7}, smile:{s:1.25, r:8}, ai:{s:1.02, r:-6}, ps:{s:1, r:4}, cntrl:{s:1.1, r:-8}, z:{s:1, r:6}},
};
const FEATURED = [
  {img:"f-crudda", logo:"crudda", w:1200, h:675, t:"Crudda", s:{en:"Pistachio launch", es:"Lanzamiento Pistacho"}, url:"#p-crudda/pistacho"},
  {img:"f-heytruffle", logo:"heytruffle", w:1200, h:675, t:"Heytruffle", s:{en:"AI content creation & social media", es:"Creación de contenido con IA y redes sociales"}, url:"#p-heytruffle"},
  {img:"f-yafu", logo:"yafu", w:1200, h:675, t:"YAFU", s:{en:"Visual identity & creative direction", es:"Identidad visual y dirección creativa"}, url:"#p-yafu"},
  {img:"f-dosel", logo:"dosel", w:1200, h:1072, t:"Dosel", s:{en:"Board game design", es:"Diseño de juego de mesa"}, url:"#p-dosel"},
];

const ROUTES = {
  "graphic-design": {view:"gd", d:"gd", filters:[["branding",{en:"Branding",es:"Branding"}],["social",{en:"Social Media",es:"Redes Sociales"}],["print",{en:"Print Design",es:"Diseño Impreso"}],["personal",{en:"Personal Projects",es:"Proyectos Personales"}]]},
  "motion": {view:"mv", d:"mv", filters:[["ai",{en:"AI Videos",es:"Videos con IA"}],["motion",{en:"Motion Graphics",es:"Motion Graphics"}],["social",{en:"Social Media Videos",es:"Videos para Redes"}]]},
  "work": {view:"wk", svc:true, filters:SERVICES.map(x => [x.k, x.t])},
  "about": {view:"about"}
};
/* Project pages. Files live in img/p/<project>/ and show top to bottom in this order.
   Each piece is ["file", width, height]. Pieces in one [ ] group sit side by side, edge to edge.
   bg = "light" or "dark" page; tint = the project colour the page leans towards (the page also picks up the colours of what is on screen).
   tint:"" keeps the page plain black (dark) or plain white (light), without colour.
   Videos play muted and looping while on screen; ones named "-anim" (made from GIFs) have no sound button.
   A video needs a still next to it called <name>-poster.jpg.
   ["11.jpg", 1920, 750, {en:"11-en.jpg"}] = a picture with its text in English: the English page shows 11-en.jpg instead.
   desc = a short text under the title (the work's tags show above it).
   ["t", {en:"...", es:"..."}] = a short title between pictures.
   filters + ["g", "name"]: buttons under the description; everything after ["g", "name"] belongs to that filter
   (until the next ["g", ...]); what comes before the first one always shows.
   ["t", {...}, "video"] or ["a", "ai"] marks a place that a link can open at: #p-crudda/@video. */
const PROJECTS = {
  yafu: {bg:"dark", tint:"#e8312b",
    desc:{en:"YAFU is a ready-meal brand. As its graphic designer I developed its visual identity, and I also worked on its creative direction, creating AI content to define the photographic style and the overall essence of the brand.",
          es:"YAFU es una marca de viandas en la que trabajé como diseñadora gráfica desarrollando su identidad visual. También trabajé en la dirección creativa, creando contenido con IA para definir el estilo fotográfico y la esencia de la marca."},
    items:[
    ["1.jpg", 1920, 1080],
    ["2.jpg", 1920, 1564],
    ["3.jpg", 1920, 921],
    ["4.jpg", 1920, 601],
    ["7.jpg", 1920, 801],
    ["5.jpg", 1920, 1763],
    ["a", "ai"],
    ["6.jpg", 1920, 960],
  ]},
  crudda: {bg:"light", tint:"#d8c8b2",
    desc:{en:"Crudda is a protein bar brand where I work as a graphic designer on its marketing and advertising team, creating graphic and audiovisual content for its social media, online pieces and merch design.",
          es:"Crudda es una marca de barritas proteicas en donde trabajo como diseñadora gráfica dentro de su equipo de marketing y publicidad, creando contenido gráfico y audiovisual para sus redes sociales, piezas online y diseño de merch."},
    filters:[["bars", {en:"Crudda Bars", es:"Crudda Bars"}], ["pistacho", {en:"Pistachio Launch", es:"Lanzamiento Pistacho"}]],
    items:[
    ["g", "bars"],
    ["1.jpg", 1920, 1080],
    ["t", {en:"Social media", es:"Redes sociales"}, "social"],
    ["2-anim.mp4", 1280, 720],
    [["3-1.mp4", 720, 1280], ["3-2.mp4", 720, 1280], ["3-3.mp4", 720, 1280]],
    ["5-anim.mp4", 1280, 720],
    ["t", {en:"Merch design", es:"Diseño de merch"}],
    ["4.jpg", 1920, 1076],
    ["8.jpg", 1920, 1334],
    ["t", {en:"Email design", es:"Diseño de mails"}],
    [["7-1.jpg", 1920, 4714], ["7-2.jpg", 1920, 4714]],
    ["t", {en:"Video editing", es:"Edición de videos"}, "video"],
    [["9-1.mp4", 720, 1280], ["9-2.mp4", 720, 1280]],
    ["g", "pistacho"],
    ["t", {en:"Pistachio launch", es:"Lanzamiento Pistacho"}],
    ["10.jpg", 1920, 1080],
    ["11.jpg", 1920, 750, {en:"11-en.jpg"}],
    ["12.jpg", 1920, 1182],
    ["13.jpg", 1920, 1080],
    ["14.jpg", 1920, 1612],
    ["15.jpg", 1920, 1164],
    ["16.jpg", 1920, 1007],
    ["17.jpg", 1920, 1252],
    [["18-1.mp4", 720, 1280], ["18-2.mp4", 720, 1280]],
  ]},
  heytruffle: {bg:"light", tint:"#f07c22",
    desc:{en:"Heytruffle is a startup building AI hosts for restaurants in the United States. I worked with the marketing team on content for its social media to launch and grow the brand from day one, mainly creating graphic and audiovisual content with AI.",
          es:"Heytruffle es una startup que desarrolla AI hosts para restaurantes en Estados Unidos. Trabajé junto al equipo de marketing en el contenido para sus redes sociales, impulsando y dando a conocer la marca desde su creación, principalmente con contenido gráfico y audiovisual creado con IA."},
    items:[
    ["1.jpg", 1920, 1080],
    ["t", {en:"Social media", es:"Redes sociales"}],
    ["2.jpg", 1920, 2007],
    ["3-anim.mp4", 960, 540],
    ["4-anim.mp4", 960, 540],
    ["t", {en:"AI content creation", es:"Contenido con IA"}, "ai"],
    ["5.jpg", 1920, 2575],
    [["6-1.mp4", 720, 1278], ["6-2.mp4", 720, 1280]],
    ["7.mp4", 1276, 718],
    ["t", {en:"Video editing & animation", es:"Edición de video y animación"}, "video"],
    [["8-1.mp4", 720, 1280], ["8-2.mp4", 720, 1280]],
    ["9.mp4", 1276, 718],
  ]},
  franki: {bg:"light", tint:"#fbe64d",
    desc:{en:"Franki is a dining rewards app based in Los Angeles, USA. As its graphic and multimedia designer, I created content for its social media and internal pieces for the company: presentations, business cards, character animations and email design.",
          es:"Franki es una app de recompensas gastronómicas con base en Los Ángeles, Estados Unidos. Trabajé como diseñadora gráfica y multimedia creando contenido para sus redes sociales y piezas internas para la empresa: presentaciones, business cards, animaciones de su personaje y diseño de mails."},
    items:[
    ["1.jpg", 1920, 716],
    ["t", {en:"Social media", es:"Redes sociales"}],
    ["2.jpg", 1920, 716],
    ["3-anim.mp4", 1600, 900],
    ["t", {en:"Business cards", es:"Business cards"}],
    ["4.jpg", 1920, 1294],
    ["5.jpg", 1920, 1650],
    ["t", {en:"Character animation", es:"Animación del personaje"}],
    ["6-anim.mp4", 1600, 416],
    ["t", {en:"Email design", es:"Diseño de mails"}],
    [["7-1.jpg", 1920, 3612], ["7-2.jpg", 1920, 3612]],
  ]},
  nexus: {bg:"dark", tint:"#c9a3f0",
    desc:{en:"Nexus is a personal and academic project: the design of a display typeface inspired by the words technology and connectivity.",
          es:"Nexus es un proyecto personal y académico de desarrollo de una fuente tipográfica display, inspirada en las palabras tecnología y conectividad."},
    items:[
    ["1-anim.mp4", 1400, 912],
    ["2.gif", 1244, 752],
    ["3-anim.mp4", 720, 900],
    ["4-anim.mp4", 1400, 442],
    ["5-anim.mp4", 720, 900],
    ["6.gif", 1400, 296],
    [["7-1.jpg", 1200, 1500], ["7-2.jpg", 1200, 1500]],
    ["8-anim.mp4", 1400, 442],
    ["9.mp4", 1280, 720],
  ]},
  dosel: {bg:"dark", tint:"#6b7a3a",
    desc:{en:"Dosel is a strategy board game set in the Misiones rainforest in Argentina. My role in the project was to create the mechanics, rules and game modes from scratch, and then lead its creative direction, designing every visual element so it would stay true to the world of the game.",
          es:"Dosel es un juego de mesa estratégico ambientado en la Selva Misionera argentina. Mi rol en el proyecto fue crear desde cero la mecánica, las reglas y los modos de juego, y luego encargarme de la dirección creativa, desarrollando todos los elementos visuales para que tuvieran coherencia con el universo del juego."},
    items:[
    ["1.jpg", 1920, 1715, {en:"1-en.jpg"}],
    ["3.jpg", 1920, 649, {en:"3-en.jpg"}],
    ["4.jpg", 1920, 266, {en:"4-en.jpg"}],
    ["5.jpg", 1920, 1466],
    ["6.jpg", 1920, 1080],
    ["7.jpg", 1920, 320, {en:"7-en.jpg"}],
    ["8.jpg", 1920, 1000, {en:"8-en.jpg"}],
    ["9.jpg", 1920, 1000],
    ["10.jpg", 1920, 320, {en:"10-en.jpg"}],
    ["11.jpg", 1920, 1831, {en:"11-en.jpg"}],
    ["12.jpg", 1920, 1080],
    ["13.jpg", 1920, 320, {en:"13-en.jpg"}],
    ["14.jpg", 1920, 1364],
    ["15.jpg", 1920, 320, {en:"15-en.jpg"}],
    ["16.jpg", 1920, 1606],
    ["17.jpg", 1920, 1137],
    ["18.jpg", 1920, 320],
    ["19.jpg", 1920, 1153],
    ["20.jpg", 1920, 1153],
    ["21.jpg", 1920, 1153],
    ["22.jpg", 1920, 320, {en:"22-en.jpg"}],
    ["23-anim.mp4", 1600, 900],
    ["24.jpg", 1920, 1627],
    ["25.jpg", 1920, 1398, {en:"25-en.jpg"}],
  ]},
  cineclub: {bg:"dark", tint:"",
    desc:{en:"Cineclub is a personal and academic editorial and typographic design project for a film club in Córdoba, Argentina.",
          es:"Cineclub es un proyecto personal y académico de diseño editorial y tipográfico para un cineclub ubicado en Córdoba."},
    items:[
    ["1.jpg", 1920, 1080],
    ["2.webp", 1920, 1222],
    [["3-1.png", 1200, 818], ["3-2.gif", 1200, 818]],
    [["4-1.png", 1200, 818], ["4-2.png", 1200, 818]],
    [["5-1.gif", 1200, 818], ["5-2.png", 1200, 818]],
    ["6.webp", 1920, 1309],
    ["7.webp", 1920, 1080],
    [["8-1.png", 1200, 818], ["8-2.png", 1200, 818]],
    [["9-1.png", 1200, 818], ["9-2.png", 1200, 818]],
    [["10-1.png", 1200, 818], ["10-2.png", 1200, 818]],
  ]},
};
const SECTIONS = {
  social:{en:"Social media designs", es:"Diseños para redes"}, motion:{en:"Motion graphics & video editing", es:"Motion graphics y edición de video"},
  email:{en:"Email design", es:"Diseño de emails"}, banners:{en:"Web banners design", es:"Diseño de banners web"}, merch:{en:"Merch design", es:"Diseño de merch"},
  motionai:{en:"Motion & AI content creation", es:"Motion y contenido con IA"}, video:{en:"Video editing", es:"Edición de video"}
};
const VIDEO_SIZE = {"v-ai1":[506,901],"v-ai2":[506,901],"v-ai3":[506,901],"v-ai4":[506,901],"v-mg1":[1218,686],"v-mg2":[1218,686],"v-so1":[1218,686],"v-so2":[506,901],"v-so3":[506,901],"v-so4":[506,901],"v-so5":[506,901]};
const NAME = "Valentina Siri";
