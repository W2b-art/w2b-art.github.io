/* ============================================================
   TRUNK + RELATIONS MANIFEST
   ══════════════════════════════════════════════════════════════
   Guillaume's curated trunk photos from js/gallery-data.js's "trunk"
   pseudo-series, plus confirmed "branch" relations. Split 2026-11-11
   into two manifests to back the two pages that replaced home.html
   (oeuvre-actuelle.html / autres-travaux.html — see js/art-trunk.js,
   which reads window.TRUNK_SET to pick one):

   - TRUNK_MANIFEST_CURRENT: Bailar la Ciudad + Lo que dejamos — the
     two active projects, each a real branch anchor with its own
     artist-statement paragraph.
   - TRUNK_MANIFEST_OTHER: every other remaining trunk photo (after
     the 2026-11-11 removals — see images/_archive/ + archived:true
     flags in gallery-data.js for what came out and why).

   Each entry points at one photo in js/gallery-data.js (GALLERY_DATA)
   by `series` (the GALLERY_DATA key) + `file` (its filename in that
   series' `images` array). Branch photos live in their own
   "branch-*" pseudo-series — none of these are part of GALLERY_ORDER
   or any gallery-*.html page, they only exist for this tree
   navigation. Only the 2 anchors below carry a `related` array; the
   rest have none, which js/art-trunk.js already handles gracefully
   (no "More like this" section rendered — see RELATED_BY_ID).

   2026-11-11 — migrated from `idx` (numeric array position) to `file`
   (filename) addressing. `idx` was a silent-corruption trap: inserting,
   removing or reordering an element in a gallery-data.js images array
   shifted every later idx reference with no error anywhere (exactly
   the ".admin/" tool had to refuse to touch trunk/branch-* arrays for
   this reason). `file` is self-healing — a photo's filename travels
   with it regardless of its position, so the .admin/ tool (and any
   future hand-edit) can freely add/remove/reorder within trunk.images
   or any branch-*.images array without breaking a single reference.
   Filenames are already how shop.html's ANCHOR_TO_PROJECT/SHOP_EXCLUDE
   address trunk photos, so this also makes the whole codebase consistent
   on one addressing scheme instead of two. See js/art-trunk.js's
   resolve() for the lookup (now `g.images.find(im => im.file === ref.file)`
   instead of `g.images[ref.idx]`), and .admin/lib/textedit.js for how
   the admin tool now manages these arrays safely. */

const TRUNK_MANIFEST_CURRENT = [

  { id:'t08', series:'trunk', file:'street-dancer-colombia-jersey-motion-night-w2b.jpg', related:[
    {series:'branch-bailar-la-ciudad',file:'man-trucker-cap-sunglasses-night-portrait-black-white-w2b.jpg'},
    {series:'branch-bailar-la-ciudad',file:'breakdancer-mid-motion-red-light-w2b.jpg'},
    {series:'branch-bailar-la-ciudad',file:'men-streetwear-cap-flip-night-black-white-w2b.jpg'},
    {series:'branch-bailar-la-ciudad',file:'man-glasses-hand-gesture-tattoos-portrait-black-white-w2b.jpg'},
    {series:'branch-bailar-la-ciudad',file:'bailar-ciudad-chaqueta-vuelo-movimiento-black-white-w2b.jpg'},
    {series:'branch-bailar-la-ciudad',file:'palacio-bellas-artes-facade-installation-print-w2b.jpg'},
    {series:'branch-bailar-la-ciudad',file:'bailar-la-ciudad-exhibition-panel-detail-w2b.jpg'},
    {series:'branch-bailar-la-ciudad',file:'cypher-miraflores-fanzine-stack-wood-table-w2b.jpg'}
], statement:{ en: "Cyphers and battles from neighborhood to neighborhood\nSix months following Medellín's hip-hop dancers. I want to show another way of being in public space: a place where we choose to create and gather, and not just a place to pass through. \nA first print was shown at the eighth edition of the “Circuito Fotográfico”, under the direction of Professor Enrique Aguirre. The work took shape through a printed fanzine: Cypher Miraflores. \nAt the same time, I am working with them on a larger project: bringing together around thirty dancers for a unique photographic cypher, conceived as a collective work.", fr: "Cyphers et battles de quartier en quartier\nSix mois à suivre les danseurs de hip-hop de Medellín. Je veux montrer une autre façon d'être dans l'espace public : un lieu où l'on choisit de créer et de se rassembler, et pas seulement un lieu à traverser. \nUn premier tirage a été présenté lors de la huitième édition du « Circuito Fotográfico », sous la direction du professeur Enrique Aguirre. Le travail a pris forme à travers un fanzine imprimé : Cypher Miraflores. \nEn parallèle, je construis avec eux un projet plus ample : réunir une trentaine de danseurs pour un cypher photographique unique, pensé comme une œuvre collective.", es: "«Cyphers» y batallas de barrio en barrio\nSeis meses siguiendo a los bailarines de hip hop de Medellín. Quiero mostrar otra forma de estar en el espacio público: un lugar donde se elige crear y reunirse, y no solo un lugar de paso. \nUn primer tiraje se presentó en la octava edición del «Circuito Fotográfico», bajo la dirección del profesor Enrique Aguirre. El trabajo cobró forma a través de un fanzine impreso: Cypher Miraflores. \nAl mismo tiempo, estoy desarrollando con ellos un proyecto más amplio: reunir a unos treinta bailarines para un «cypher» fotográfico único, concebido como una obra colectiva." } },
  { id:'t16', series:'trunk', file:'abandoned-train-wagons-junkyard-color-w2b.jpg', related:[
    {series:'branch-lo-que-dejamos',file:'scrap-metal-yard-entrance-barbed-wire-workers-w2b.jpg'},
    {series:'branch-lo-que-dejamos',file:'abandoned-factory-water-tower-overgrown-w2b.jpg'},
    {series:'branch-lo-que-dejamos',file:'ruined-building-interior-debris-furniture-w2b.jpg'},
    {series:'branch-lo-que-dejamos',file:'calle-54-street-sign-rubble-w2b.jpg'},
    {series:'branch-lo-que-dejamos',file:'lo-que-dejamos-exhibition-wide-parque-luces-w2b.jpg'},
    {series:'branch-lo-que-dejamos',file:'lo-que-dejamos-exhibition-panel-angle-w2b.jpg'},
    {series:'branch-lo-que-dejamos',file:'lo-que-dejamos-exhibition-panel-closeup-w2b.jpg'},
    {series:'branch-lo-que-dejamos',file:'medellin-bella-artes-locomotora-abandonada-color-w2b.jpg'},
    {series:'branch-lo-que-dejamos',file:'medellin-bella-artes-pano-taller-luz-color-w2b.jpg'}
  ], statement:{ en: "These abandoned places in Medellín carry a memory that the city has stopped looking at: I photograph them so that everyone, in turn, has the opportunity to see them in a new light, with a new perspective, and a different approach. \nThe series was first presented in 2026, as part of the Medellín Institute of Fine Arts' documentary photography workshop; it keeps getting richer as new locations emerge.", fr: "Ces lieux abandonnés de Medellín portent une mémoire que la ville a cessé de regarder : je les photographie pour que chacun ait, à son tour, la possibilité de les voir sous un nouveau jour, une nouvelle lumière, une autre approche. \nLa série a été présentée une première fois en 2026, dans le cadre du semillero de fotografía documental de l'Instituto de Bellas Artes de Medellín ; elle continue de s'enrichir à mesure que de nouveaux lieux apparaissent.", es: "Estos lugares abandonados de Medellín guardan un recuerdo que la ciudad ha dejado de contemplar: los fotografío para que todo el mundo tenga, a su vez, la posibilidad de verlos bajo una nueva perspectiva, una nueva luz, otro enfoque. \nLa serie se presentó por primera vez en 2026, en el marco del semillero de fotografía documental del Instituto de Bellas Artes de Medellín; sigue enriqueciéndose a medida que aparecen nuevos lugares." } },
  /* anchor: bailar la ciudad.jpg — opens the bailar-la-ciudad branch (7
     related: 4 portraits + 3 exhibition-install shots added 2026-10-31).
     Statement = real paragraph from the dossier (D:\Documents\
     W2b-Portfolio-Dossier-v3\index.html, p10 "desc"). */

  /* anchor: proyecto bella artes-24.jpg — opens the lo-que-dejamos branch (7
     related: 4 location photos + 3 exhibition-install shots added
     2026-10-31). Statement = real paragraph from the dossier (p5 "desc"); the
     ES quote is the official exhibition intention text, printed on the
     actual panel at Palacio de Bellas Artes — use verbatim, see
     project_memoria_urbana_medellin.md. */
];

/* 2026-11-01 — 11 more branches wired in, per the hand-curated
   proposal reviewed and approved in an earlier session
   (trunk-branch-candidates-v2/manifest.json): STRONG/MODERATE
   matches only. t13/t17 have no related entry — the candidate review
   found nothing better than a WEAK or NO MATCH for them, so they stay
   singular rather than force a weak link (same standard already
   applied to t06/pinball originally). t02 got a branch on 2026-11-01
   after a second pass over newly added source photos turned up a
   genuine match (same shoot, same driftwood, wide shot vs. the
   trunk's macro detail). */
const TRUNK_MANIFEST_OTHER = [
  { id:'t01', series:'trunk', file:'mussels-barnacles-encrusted-rock-coastal-macro-w2b.jpg', related:[
    {series:'branch-coastal-texture',file:'000036320002.jpg'},
    {series:'branch-coastal-texture',file:'weathered-rock-formation-coastal-texture-w2b.jpg'},
    {series:'branch-coastal-texture',file:'contemplations-stone-cairn-rocky-shore-black-white-w2b.jpg'},
    {series:'branch-coastal-texture',file:'contemplations-sea-stacks-pillars-black-white-w2b.jpg'}
] },
  { id:'t02', series:'trunk', file:'dead-trees-rocky-shore-mountains-black-white-w2b.jpg', related:[
    {series:'branch-driftwood-shore',file:'contemplations-windswept-tree-cliff-edge-black-white-w2b.jpg'},
    {series:'branch-driftwood-shore',file:'contemplations-stone-tower-well-black-white-w2b.jpg'},
    {series:'branch-driftwood-shore',file:'serie-85-2.jpg'},
    {series:'branch-driftwood-shore',file:'driftwood-pebble-beach-mountains-black-white-w2b.jpg'}
] },
  { id:'t04', series:'trunk', file:'contemplations-wrecked-boat-rocky-shore-black-white-w2b.jpg', related:[
    {series:'branch-wrecked-boat',file:'wrecked-boat-hull-close-up-black-white-w2b.jpg'},
    {series:'branch-wrecked-boat',file:'wrecked-boat-full-view-colour-w2b.jpg'},
    {series:'branch-wrecked-boat',file:'wrecked-boat-pl5-marking-black-white-w2b.jpg'},
    {series:'branch-wrecked-boat',file:'contemplations-two-boats-misty-still-water-w2b.jpg'}
] },
  { id:'t06', series:'trunk', file:'pinball-arcade-machine-jackpot-cards-neon-w2b.jpg', related:[
    {series:'branch-pinball',file:'circus-tent-entrance-blue-neon-arches-w2b.jpg'},
    {series:'branch-pinball',file:'teal-neon-light-trails-abandoned-interior-w2b.jpg'},
    {series:'branch-pinball',file:'dj-booth-neon-light-trails-nightclub-w2b.jpg'},
    {series:'branch-pinball',file:'000027230023.jpg'}
] },
  { id:'t11', series:'trunk', file:'man-silhouette-bench-dramatic-sunset-sky-w2b.jpg', related:[
    {series:'branch-coastal-bench',file:'figure-seated-bench-bay-view-black-white-w2b.jpg'},
    {series:'branch-coastal-bench',file:'couple-bench-overlooking-water-w2b.jpg'},
    {series:'branch-coastal-bench',file:'solitary-figure-bench-tropical-tree-seaside-black-white-w2b.jpg'},
    {series:'branch-coastal-bench',file:'coastal-path-bench-ocean-view-faded-film-w2b.jpg'}
] },
  { id:'t13', series:'trunk', file:'hands-playing-double-bass-black-white-w2b.jpg', related:[
    {series:'branch-t13',file:'6607-9.jpg'},
    {series:'branch-t13',file:'6607-36.jpg'},
    {series:'branch-t13',file:'6607-34.jpg'},
    {series:'branch-t13',file:'000066060021.jpg'}
  ] },
  { id:'t17', series:'trunk', file:'woman-car-window-candid-street-black-white-w2b.jpg', related:[
    {series:'branch-t17',file:'medellin-candy-vendor-elder-colourful-market-stall-w2b.jpg'},
    {series:'branch-t17',file:'tattoo-artist-desk-work-flash-art-wall-w2b.jpg'},
    {series:'branch-t17',file:'serie-20-8.jpg'},
    {series:'branch-t17',file:'vintage-costume-shop-neon-tubes-fur-coats-w2b.jpg'},
    {series:'branch-t17',file:'serie-7-6.jpg'}
] },
  { id:'t18', series:'trunk', file:'dark-bay-coastline-silhouette-dramatic-sky-black-white-w2b.jpg', related:[
    {series:'branch-dark-bay',file:'buoy-silhouette-bay-dramatic-sunset-sky-w2b.jpg'},
    {series:'branch-dark-bay',file:'sunset-lake-mountain-silhouette-bird-film-w2b.jpg'},
    {series:'branch-dark-bay',file:'contemplations-cliff-coastline-black-white-w2b.jpg'},
    {series:'branch-dark-bay',file:'000084440009.jpg'}
  ] },
  { id:'t19', series:'trunk', file:'bolts-nuts-industrial-gear-close-up-black-white-w2b.jpg', related:[
    {series:'branch-industrial',file:'motorcycle-frame-mechanical-detail-black-white-w2b.jpg'},
    {series:'branch-industrial',file:'man-junkyard-stripped-car-parts-black-white-w2b.jpg'},
    {series:'branch-industrial',file:'6172-1.jpg'}
] },
  /* t3's old anchor (trunk/000084400023.jpg) was archived at some point
     (images/_archive/trunk/ — see .admin or the 2026-11-11 archival pass),
     which silently orphaned this entire branch: resolve() skips an
     archived ref, so the whole t3 entry dropped out of TRUNK and "chemins"
     never rendered anywhere, even though its own 5 photos + curated title
     were all still live. Fixed 2026-11-25 by promoting one of those still-
     live branch photos to be the anchor instead of restoring the archived
     one (no undo of a prior archival decision without knowing why it was
     made). */
  { id:'t3', series:'branch-t3', file:'stone-corridor-ruins-arches-vanishing-point-black-white-w2b.jpg', related:[
    {series:'branch-t3',file:'bamboo-tunnel-pond-stone-wall-w2b.jpg'},
    {series:'branch-t3',file:'medellin-bioreactor-laboratory-green-tanks-science-w2b.jpg'},
    {series:'branch-t3',file:'serie-63-12.jpg'},
    {series:'branch-t3',file:'serie-63-07.jpg'}
] },
  { id:'t5', series:'trunk', file:'000024250007.jpg', related:[
    {series:'branch-t5',file:'serie-82-8.jpg'},
    {series:'branch-t5',file:'Stand-alone-2.jpg'},
    {series:'branch-t5',file:'serie-76-5.jpg'},
    {series:'branch-t5',file:'serie-53-5.jpg'},
    {series:'branch-t5',file:'3757-17.jpg'}
  ] }
];
