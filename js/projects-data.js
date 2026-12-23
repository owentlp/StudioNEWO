/* ============================================================
   PROJECT TEXT + IMAGE LISTS · edit this file only.
   Replace anything inside [square brackets]. Any field left in
   [brackets] or "" is treated as empty and its section hides
   automatically, so you can fill projects in as you go.

   All copy below is final English. Dimensions left as
   "[dimensions]" hide their spec row until filled (no em dashes).

   IMAGE SETS (drop real files in projects/<name>/, keep the names):
     gallery[]     hero gallery, first item is the opening hero image
     process[]     labelled process scatter (processNotes captions them) -
                   this is the ONLY scatter section project.html renders. All
                   hand-positioned photos (fabrication steps AND finished/
                   aesthetic shots alike) belong in this one array.
     (The V2 text has no images: the V2 section is not rendered, and its
      v2-01 photos left the shipped site on 2 Nov 2026.)

   TWO RULES THAT CONTROL THE LOOK:

   1) FILE TYPE = INTENT
        .jpg  -> a framed photo, cropped to fit its box
        .png  -> a CUT-OUT: transparent background, no crop, sits on
                 the paper "printed on the page"

   2) STRING = RANDOM,  OBJECT = PINNED
        "scatter-05.jpg"                         <- auto-scattered
        { src:"scatter-01.jpg", bleed:"left",    <- pinned (an anchor)
          span:6, ar:"1/1", mt:0 }
      Object fields (all optional except src):
        bleed : "left" | "right" | "full"   (touch that page edge)
        span  : 1-12 columns wide            (used with bleed, default 6)
        col   : "3 / 8"                      (exact grid columns)
        ar    : "4/3" "3/2" "16/9" "1/1" ... (aspect for framed photos)
        mt    : 120                          (white space above, px)
        shift : -21                          (vw: pull the LEFT edge that far
                                              PAST the window edge, so the
                                              image hangs off the page like
                                              TRAK's LED photo in the Figma)
        cut   : true / false                (force cut-out; else read .png)
        cap   : "caption text"             (micro caption under it)
        capOn : true                        (sit that caption ON the image)
        idx   : true                        (show the [NN] index number)

   TEXT FIELDS
        KEY WORDS (19 Nov 2026)  two asterisks each side of the words to mark, **like this**,
                    in summary, howItWorks, howItWorksMore, processText, processMore and
                    lifecycle. The page sets them on a soft block (css/style.css "3 KEY WORDS");
                    a full stop right after the closing asterisks joins the block.
                    At most one per paragraph, only the phrase that carries the idea.
        made     true = built, so the page shows the Availability section (8 Dec 2026:
                    opt-in; no mark or false = no Availability section).
                    The words come from each product's copy.txt, marked the same way.
        status   where the product is right now, shown in the spec line under
                    the hero photo after a small red square, e.g. "Alpha prototype",
                    "V2 in development", "Made to order", "Small batch, spring".
                    Keep it factual and short. Leave "" to hide.
        availability one honest commerce line shown under the status. Fixed
                    vocabulary, pick one: "Not for sale yet. Ask to be told when
                    it is." / "Made to order. Lead time on request." / "Made to
                    order, about N weeks. CA$X." / "One-off, sold."
        exhibited   where it was shown, e.g. "IDS Toronto, 2025". "" to hide.
        price       shown in the spec row when set, e.g. "CA$640". "" to hide.
        variants    colour / material / finish options (2026-11-02). [] for none;
                    with two or more, a FINISH row of swatches appears under the
                    material chips. Each option:
                      { id:"walnut",            folder name, letters and dashes
                        name:"Walnut",          shown beside the swatches
                        swatch:"#5b3a29",       a hex colour, OR a small square
                                                image in projects/<id>/variants/
                                                e.g. "walnut-swatch.jpg"
                        model:"Walnut",         optional: the KHR_materials_variants
                                                name baked into the GLB (Blender:
                                                one material per option); the 3D
                                                model swaps to it. Omit if the GLB
                                                has no variants.
                        images:["hero.jpg", "gallery-02.jpg"]
                                                optional: photos that change. Put
                                                each under projects/<id>/variants/
                                                <id>/ with the SAME filename as the
                                                original; photos not listed stay as
                                                the default, and a listed photo that
                                                is missing falls back to it. Run
                                                tools/make-image-variants.py after
                                                adding them (sm/ md/ + sizes).
                        alt:{"hero.jpg":"TRAK in walnut ..."}
                                                optional (2026-11-03): alt text per
                                                swapped photo, keyed by filename;
                                                without it the default alt stays.
                        materials:"Walnut, frosted glass, aluminum, electronics"
                                                optional (2026-11-03): this option's
                                                material line, same format as the
                                                product's `materials`; the chips under
                                                the hero switch to it. Without it the
                                                product's line stays. }
                    The FIRST option is the default and uses the original files
                    (no folder needed). The choice goes into the INQUIRE link
                    (contact.html?about=TRAK&finish=Walnut) and ?finish=walnut
                    in a product address opens it in that finish.
        kind     what the product IS, in plain words ("flat-pack lounge chair").
                    Goes into the page title and search/share previews:
                    "NEB, flat-pack lounge chair · STUDIO NEWO". Re-run
                    tools/make-project-pages.py after changing it.
        teaser   the short italic line on the hero (the "catchy sentence").
                    This only lives on the project page now, the home page
                    dock shows title/date only, no catch phrase, so don't
                    add a "caption" field back in without checking with Owen.
        summary  the brief description paragraph under the hero (right column).
                    Keep to a couple of sentences.
        summaryMore optional. Fuller version behind an info icon next to the
                    summary. Leave "" for no icon.
        howItWorks  the mechanism paragraph
        processText the process writing. Blank-line-separated paragraphs
                    render as SMALL text cells side by side INSIDE the
                    scatter, under the first image (like the Figma's two
                    description boxes). Keep each one short.
        processMore optional. Fuller process story behind an info icon on
                    the first process text cell. Leave "" for no icon.
        processBottomMore optional. Fuller story behind an info icon on the
                    SECOND process text cell (the bottom block). Leave ""
                    for no icon. Only TRAK and NEB currently use this.
        v2          next steps / reflection paragraph. Keep to a couple of
                    sentences, and don't restate a diagnosis the process
                    section already made, only state what changes next.
        v2More      optional. Fuller version behind an info icon next to v2.
                    Leave "" for no icon.

   PRODUCT CODE (the "code" field, shown as the small L01.1-style tag)
        Format: CATEGORY + product number within that category + ".version"
          S  = Seating       (NEB is S01, LOOTS is S02)
          L  = Lighting      (TRAK is L01, HALO is L02, a separate product)
          A  = Accessories
          H  = Appliances    (FLOW, a desk fan; kept distinct from "A" above)
          J  = Jewellery
          AU = Audio         (OMNI; two letters since "A" was already taken twice)
          X  = Other / uncategorized
        The number identifies the PRODUCT LINE (01 = the first seating design
        ever made); the .version identifies an iteration of that SAME product
        (a NEB V2 would be S01.2, not a new S02). A genuinely new, separate
        product in the same category gets the next number instead (HALO is
        L02, not a version of TRAK). Not final, rename/renumber freely.

   HERO SPEC BLOCK (the small block under the hero photo)
        Two terse lines, kept deliberately blocky. They come straight from:
          date       -> e.g. "2026"
          size       -> e.g. "180 x 180 x 320 mm"  (leave "[dimensions]" to hide)

   MATERIALS (2026-07-09: moved. materials is now shown as single-word chips
   directly under the hero image/specs, each one linking to its entry on the
   Material Guide (materials.html) automatically, matched by name against
   js/materials-data.js - no slug to maintain by hand here, just spell the
   material the same way it's named there. designTags and lifecycle moved
   into the PROCESS section as one more scattered text cell instead of their
   own section.)
        materials  -> comma-separated, e.g. "Cherry, glass, aluminum" becomes
                      three linked chips: CHERRY / GLASS / ALUMINUM.
        lifecycle  -> one sentence on disassembly / end of life / repairability,
                      shown in the process scatter. Leave "" to hide.
        drawings   -> optional (8 Dec 2026): the public dimension sheets, { mm:"X_dimensions_mm.pdf",
                      inch:"X_dimensions_in.pdf" }, files in projects/<id>/ (copied from the product's
                      02_Drawings/Customer). Shown in the spec line in place of the size: Dimensions: IN MM (14 Dec 2026).
                      Leave out for none (no dead link).
        downloads  -> optional (6 Dec 2026, BACKLOG B9): files to take away, each
                      { label:"Care guide", file:"x.pdf", note:"PDF, 1 MB" }. Never assembly or build
                      instructions (Owen, 8 Dec 2026: none on the site; push-to-repo.ps1 blocks them).
                      the file in projects/<id>/. Shown as text links under the
                      MATERIAL GUIDE link (needs a lifecycle line). Leave out for none.
        designTags -> array of short, provable claims shown in red in the
                      process scatter, e.g. ["Designed for disassembly",
                      "Repairable", "Open source"]. Only list ones that are
                      actually true for that project, this is a claim, not a
                      mood board. Leave [] to hide.
        materialsImage -> no longer used (the standalone MATERIALS section
                      this was for was retired). Safe to ignore/delete.

   INFO ICON (progressive disclosure: a short line stays on the page, a
   longer one sits behind a small "i" button, click to expand)
        howItWorksMore -> optional. If set, howItWorks can stay to a couple of
                      sentences and the rest goes here, behind an info icon
                      next to it. Leave "" and howItWorks just shows in full
                      with no icon.
        components -> optional array for the COMPONENT SPREAD section (a row
                      of individual labelled part photos after PROCESS):
                        { src:"part.jpg", name:"Driver board", note:"..." }
                      note is optional too and, if set, becomes that part's
                      info-icon detail. Leave the array empty (or omit) to
                      hide the whole section, same as everything else here.

   VIDEO SLOTS (one per section, leave "" to hide; drop an mp4 in the
   project folder and name it here to fill it):
        heroVideo   plays in the hero, under the title/photo
        galleryVideo  sits as one more tile in the hero's thumbnail gallery
        hiwVideo    plays below the mechanism graphic in HOW IT WORKS
        processVideo  sits as one more tile in the PROCESS scatter
        v2Video     plays alongside the V2 images

   3D MODEL  (the rendered model + AR run on Google's <model-viewer>)
        model        plain geometry GLB (fallback if no render is set)
        modelRender  the textured render GLB -> shown in the viewer
        modelUSDZ    optional .usdz for iOS AR (Quick Look). Android AR works
                     from the GLB without this; iOS needs the .usdz.
        modelV2      optional, a V2 model to swap to
        Material switching: bake KHR_materials_variants into the GLB and a
        material dropdown appears automatically. Explode: bake a glTF animation
        whose name contains "explode" and an EXPLODE button appears. The
        viewer sits still at rest.
   ============================================================ */
const PROJECTS = {

  "trak": {
    objects:   true,
    drawings:  { mm:"TRAK_dimensions_mm.pdf", inch:"TRAK_dimensions_in.pdf" },   // 8 Dec 2026 (LI01_TRAK/02_Drawings/Customer, LI01.2 beta sheets, DRAFT)
    title:     "TRAK",
    kind:      "presence-sensing table lamp",
    made:      true,                   // 8 Dec 2026: built, so it shows Availability (opt-in)
    status:    "Alpha prototype",
    availability: "Not for sale yet. Ask to be told when it is.",
    exhibited: "",
    code:      "L01.1",
    date:      "2026",
    teaser:    "A light that responds to your presence.",
    summary:   "The light switch has barely changed in over a century. TRAK replaces it with **spatial awareness**. The lamp tracks movement within a room, brightening as you approach, dimming as you walk away and turning off when you leave.",
    summaryMore:"",
    materials: "Cherry, frosted glass, aluminum, electronics",
    lifecycle: "The base, shade and chassis pull apart. Each can be **repaired, upgraded or recycled** on its own.",
    designTags:["Designed for disassembly", "Repairable"],
    size:      "4 in dia x 9.5 in tall",
    price:     "",
    variants:  [],
    /* ALT TEXT. What each photo actually shows, for screen readers and for
       image search - these photographs are the portfolio, and an empty alt
       tells both of them the image is decorative. Keyed by filename so the
       gallery and process arrays stay as they are. A file with no entry
       here falls back to the project title. */
    alt: {
      "gallery-01.jpg": "The TRAK lamp unlit on a wooden cabinet beside a window, showing the frosted glass shade and turned cherry cap",
      "gallery-02.jpg": "TRAK lit deep blue and seen from above, the turned cherry cap and the LED matrix's graded light across the frosted shade",
      "gallery-03.jpg": "TRAK lit warm orange against a dark wall, the addressable LED matrix visible as a pixel grid through the frosted glass",
      "gallery-04.jpg": "TRAK lit red beside a white brick wall, the LED matrix pixels legible through the glass diffuser",
      "gallery-05.jpg": "Close detail of TRAK's frosted glass shade lit red, showing the LED matrix pixels and the seam at the cherry base",
      "gallery-06.jpg": "Render of the TRAK beta lamp lit warm, rows of soft LED points glowing through the frosted glass above a birch plywood base",
      "gallery-07.jpg": "Render of the TRAK beta lamp unlit in window light, a frosted glass cylinder between a birch plywood base and cap",
      "gallery-08.jpg": "Close render of TRAK's birch plywood base, showing the layered edges, the grey dial and the USB-C port",
      "hero.jpg": "TRAK presence-sensing LED table lamp lit warm amber in a dark room, its frosted glass cylinder glowing above a cherry base",
      "scatter-01.jpg": "Close view of the addressable RGB LED matrix panel used in TRAK, individual LED packages on a flexible circuit board",
      "scatter-02.webp": "TRAK's breadboard prototype: microcontroller, millimetre-wave radar presence sensor and jumper wires on the workbench",
      "scatter-03.jpg": "Cherry hardwood grain, the material used for TRAK's turned cap and base",
      "scatter-04.webp": "TRAK's electronics laid out flat: the addressable LED matrix panel with its microcontroller, radar sensor module and power supply",
      "scatter-05.webp": "TRAK separated into its three main parts: the frosted glass shade, the turned cherry cap and the LED cylinder on its cherry base",
      "scatter-06.jpg": "TRAK lit low in a dark room, the lamp's ambient glow reflected across the floor"
    },
    gallery:   ["hero.jpg", "gallery-01.jpg", "gallery-02.jpg", "gallery-03.jpg", "gallery-04.jpg", "gallery-05.jpg", "gallery-06.jpg", "gallery-07.jpg", "gallery-08.jpg"],
    heroVideo: "demo.mp4",
    galleryVideo: "",
    model:     "model.glb",
    modelRender: "modelrender.glb",
    modelUSDZ: "model.usdz",
    modelV2:   "",
    mechanism: "mechanism.html",
    hiwVideo:  "",
    howItWorks:"A radar module hidden inside the housing **reads where you are**. The firmware maps that position onto a 256-LED matrix behind the frosted glass, so the brightness and the lit column of the cylinder follow you.",
    howItWorksMore:"Many modern conveniences require pulling out a phone. TRAK avoids this. **One push-button dial** covers dimming, power and the choice of mode. Set it once and let the lamp react to you. A phone interface is in development for those who prefer it; the dial stays the primary control. The photos show the first TRAK, in cherry, 4 in across. The renders, 3D model and dimension drawings show the next version, in birch plywood, 3 1/8 in across.",
    components: [],
    // pinned to the Figma composition: LED macro bleeding OFF the left edge
    // (shift is vw past the window edge), breadboard cut-out lower right.
    // The two processText paragraphs land side by side under the LED photo.
    process:   [
      { src:"scatter-01.jpg",  col:"1 / 7",  ar:"4/3", mt:0, shift:-21 },
      { src:"scatter-02.webp", col:"9 / 13", cut:true, mt:300 },
      { src:"scatter-04.webp", col:"3 / 9",  cut:true, mt:130, labels:[
        /* x/y are % positions of each label's top-left on the container. The
           photo is shifted right (see .comp-spread img in style.css) so the
           left labels sit in the gap, level with their part. */
        { t:"LED matrix",      x:46, y:8,  name:"WS2812B 16 x 16 panel", spec:"256 individually addressable RGB LEDs on a single data line, 5 V." },
        { t:"mmWave radar",    x:1,  y:23, name:"Ai-Thinker RD-03D", spec:"24 GHz mmWave radar. Tracks up to three people at once. UART output." },
        { t:"Microcontroller", x:1,  y:49, name:"ESP32-S3 Mini", spec:"Dual-core MCU with Wi-Fi and Bluetooth. Runs the firmware: reads the radar and the dial and drives the LED matrix." },
        { t:"Dial",            x:1,  y:74, name:"EC11 rotary encoder", spec:"Rotate to dim, push to switch power and modes. 20 detents per turn." }
      ] },
      { src:"scatter-03.jpg",  bleed:"right", span:4, ar:"3/4", mt:60, cap:"Cherry, laminated and cut" },
      { src:"scatter-05.webp", col:"1 / 7",           cut:true, mt:80,  cap:"Exploded view" },
      { src:"scatter-06.jpg",  bleed:"right", span:6, ar:"3/2", mt:90, cap:"Lit", capOn:true }
    ],
    processNotes:[],
    processText:"The aim was to use current sensor technology to change how people interact with light: **past the on/off switch, and without a smart-home system**.",
    processMore:"The design hinges on the RD-03D millimetre-wave radar, which **senses through the housing**, so the form needed no window for it. The hardest compromise was fitting the electronics inside the form. Form follows function in the studio, so the electronic chassis was built first. The final proportions were set by the frosted glass shade available during prototyping.",
    processBottomMore:"",
    processVideo: "",
    v2:        "V2 moves the electronics into one core that drops into different housings.",
    v2More:    "",
    v2Video:   ""
  },

  "omni": {
    objects:   true,
    title:     "OMNI",
    kind:      "omnidirectional loudspeakers",
    made:      true,                   // 8 Dec 2026: built, so it shows Availability (opt-in)
    status:    "Alpha prototype",
    availability: "Not for sale yet. Ask to be told when it is.",
    exhibited: "",
    code:      "AU01.1",
    date:      "2025",
    teaser:    "A continuous acoustic field.",
    summary:   "Listening at home has become more transient: people no longer sit in one sweet spot facing two speakers. OMNI is a pair of omnidirectional loudspeakers built to fill the room evenly, wherever you stand.",
    summaryMore:"",
    materials: "Cast aluminum, machined aluminum, purpleheart, driver",
    lifecycle: "The driver unscrews from the enclosure for servicing or a better driver later.",
    drawings:  { mm:"OMNI_dimensions_mm.pdf", inch:"OMNI_dimensions_in.pdf" },   // 8 Dec 2026: public dimension sheets (AU01_OMNI/02_Drawings/Customer); the assembly instructions link is gone (Owen: "remove all assembly instructions from the site")
    designTags:["Upgradable electronics"],
    size:      "7 x 7 x 9 in each (178 x 178 x 229 mm), pair",
    price:     "",
    variants:  [],
    /* ALT TEXT. What each photo actually shows, for screen readers and for
       image search - these photographs are the portfolio, and an empty alt
       tells both of them the image is decorative. Keyed by filename so the
       gallery and process arrays stay as they are. A file with no entry
       here falls back to the project title. */
    alt: {
      "gallery-01.jpg": "Detail of OMNI's upward-firing driver and the sand-cast aluminum diffuser cone suspended beneath the purpleheart top plate",
      "gallery-02.jpg": "OMNI from a low angle, the gap between cabinet and top plate revealing the driver firing up into the diffuser cone",
      "gallery-03.jpg": "The OMNI speaker on a wooden cabinet beside a window, showing its proportions in a room",
      "gallery-04.jpg": "OMNI photographed square on, the purpleheart grain running across the solid hardwood speaker cabinet",
      "hero.jpg": "The OMNI omnidirectional speaker: a solid purpleheart cabinet with a floating top plate on machined aluminum standoffs",
      "scatter-01.jpg": "Purpleheart cabinet blanks for OMNI on the workbench beside a mallet and hand tools",
      "scatter-02.jpg": "The sand-casting mould opened to reveal OMNI's cast aluminum diffuser cone still sitting in the sand",
      "scatter-03.jpg": "Two raw sand-cast aluminum diffuser cones straight out of the mould, before machining",
      "scatter-04.jpg": "A machined aluminum diffuser cone beside a raw sand casting on the metal shop bench",
      "scatter-05.jpg": "An assembled OMNI prototype, purpleheart cabinet and top plate mounted on their aluminum standoffs"
    },
    gallery:   ["hero.jpg", "gallery-01.jpg", "gallery-02.jpg", "gallery-03.jpg", "gallery-04.jpg"],   // keep at 4 thumbnails: the 3D model and mechanism are laid out against the gallery columns
    heroVideo: "",
    galleryVideo: "",
    model:     "",
    modelRender: "modelrender.glb",
    modelExplode: { zoom: 1.97, rise: 0.109 },   // from OMNI_web.json (pipeline). Unused since 2026-10-28: project.html fits the exploded framing from the parts
    modelV2:   "",
    mechanism: "mechanism.html",
    hiwVideo:  "",
    howItWorks:"The coaxial driver fires straight up into a cast aluminum cone suspended above it. The cone turns the sound sideways and spreads it through 360 degrees.",
    howItWorksMore:"The driver is a 5.5 in coaxial unit. The cone is sand-cast and hand-finished, and hangs from a purpleheart top plate on machined aluminum standoffs. The enclosure is mitred from solid purpleheart, one of the densest hardwoods, chosen for mass and stiffness so the cabinet itself stays quiet.",
    components: [],
    process:   [
      /* 2026-10-02 image pass: scatter-04 (parts lying on a scrap pile) cut.
         Captions are not displayed; they are kept true to the image anyway. */
      { src:"scatter-01.jpg", bleed:"left", span:6, ar:"4/3", mt:0, cap:"Cabinet blanks" },
      { src:"scatter-03.jpg", col:"8 / 13",           mt:70,  cap:"Cast, before trimming" },
      { src:"scatter-05.jpg", col:"2 / 7",            mt:90,  cap:"Assembled, second cabinet behind" },
      { src:"scatter-02.jpg", bleed:"right", span:5, ar:"4/3", mt:40,  cap:"The mould, opened" }
    ],
    processNotes:[],
    processText:"The starting point was the Bang & Olufsen BeoLab 5 and its acoustic lens. The goal was the same geometry in raw materials, cast and machined in the studio, at a fraction of the cost.",
    processMore:"The form was set by the materials, the casting process and the dispersion angle, not by styling. Purpleheart and aluminum were chosen for mass, stiffness and how they sound. The cone angle was calculated for the coaxial driver, so the pair gives up a fixed stereo image for sound in every direction.",
    processVideo: "",
    v2:        "The current pair runs inexpensive coaxial drivers and their stock crossover, enough to prove the enclosure and diffuser. Next is better drivers matched to the diffuser, the part of the chain most likely limiting the sound.",
    v2More:    "",
    v2Video:   ""
  },

  "neb": {
    objects:   true,
    // 23 Dec 2026 (Owen: "Fix and publish"): sheets off, they show the canvas sling version, not this chair. Back on with a correct sheet:
    // drawings:  { mm:"NEB_dimensions_mm.pdf", inch:"NEB_dimensions_in.pdf" },   // 8 Dec 2026 (SE01_NEB/02_Drawings/Customer, SE01.2 beta 2 sheets, DRAFT)
    title:     "NEB",
    kind:      "flat-pack lounge chair",
    made:      true,                   // 8 Dec 2026: built, so it shows Availability (opt-in)
    status:    "Alpha prototype",
    availability: "Not for sale yet. Ask to be told when it is.",
    exhibited: "",
    code:      "S01.1",
    date:      "2024",
    teaser:    "A study in tension and flat-pack mechanics.",
    summary:   "Flat-pack furniture usually means cheap materials and a short life. NEB pushes against that. It is a lounge chair that ships flat and assembles in minutes with a hex key.",
    summaryMore:"",
    materials: "Birch plywood, hardwood dowels, foam",
    lifecycle: "The chair unscrews back to flat panels and dowels, so any single part can be replaced on its own.",
    designTags:[],
    size:      "24 x 24 x 24 in (assembled)",
    price:     "",
    variants:  [],
    /* ALT TEXT. What each photo actually shows, for screen readers and for
       image search - these photographs are the portfolio, and an empty alt
       tells both of them the image is decorative. Keyed by filename so the
       gallery and process arrays stay as they are. A file with no entry
       here falls back to the project title. */
    alt: {
      "gallery-01.jpg": "NEB from the side, showing the birch plywood panel fixed onto the hardwood dowel frame",
      "gallery-02.jpg": "NEB's bare frame: hardwood dowels running between two plywood side panels, held by tension with no glue or brackets",
      "gallery-03.jpg": "A disassembled NEB leaning against a wall outdoors, one plywood panel and the bundle of hardwood dowels ready to flat-pack",
      "gallery-04.jpg": "Detail of NEB's red seat cushion meeting the birch plywood side panel and its row of dowel ends",
      "gallery-05.jpg": "NEB's dowel frame part-built, seven hardwood dowels standing in the Baltic birch plywood base",
      "gallery-11.jpg": "Render of the NEB alpha prototype in low light, sun falling across one birch plywood side panel and its end caps",
      "gallery-12.jpg": "Render of the NEB alpha prototype from the front, red seat and back cushions held between the two plywood side panels",
      "gallery-13.jpg": "Render of the NEB alpha prototype in side elevation, the end caps set out across the Baltic birch plywood panel",
      "gallery-14.jpg": "Render of the NEB alpha prototype from behind at three quarters, the hardwood dowels running between the side panels",
      "gallery-15.jpg": "Exploded render of the NEB alpha prototype: two plywood side panels, seven shouldered dowels and the two cushions pulled apart",
      "gallery-16.jpg": "Render of the NEB alpha prototype at three quarters on a pale ground, the red cushions between the birch plywood panels",
      "gallery-17.jpg": "Render detail of the NEB alpha prototype: two end caps on the side panel, the plywood edge beside the red cushion",
      "gallery-18.jpg": "Render detail of the NEB alpha prototype: two plywood end caps on the panel face, each held by a flush hex screw",
      "gallery-21.jpg": "Close-up render of the NEB alpha prototype: hardwood dowels crossing the red back cushion to meet the side panel",
      "gallery-22.jpg": "Close-up render of the NEB alpha prototype: the plywood panel edge, an end cap and the weave of the red cushion",
      "gallery-23.jpg": "Close-up render of the NEB alpha prototype: the seam of the red seat cushion above a hardwood dowel",
      "gallery-24.jpg": "Close-up render of the NEB alpha prototype: two end caps with countersunk hex screws on the birch plywood face",
      "turntable.mp4": "Rendered turntable of the NEB alpha prototype, one full turn, silent looping clip",
      "explode.mp4": "Rendered exploded view of the NEB alpha prototype: the cushions lift out, then the side panels come off the dowels; silent looping clip",
      "hero.jpg": "The NEB flat-pack lounge chair assembled, red upholstery between two Baltic birch plywood side panels",
      "scatter-01.jpg": "NEB's cut parts laid out on the floor: the row of shouldered dowels and their end caps above the Baltic birch plywood panels",
      "scatter-02.jpg": "NEB's dowel frame part-built, seven hardwood dowels standing in the Baltic birch plywood base",
      "scatter-03.webp": "The finished NEB lounge chair outdoors, low sun throwing the dowel shadows across the ground",
      "scatter-04.jpg": "A NEB birch plywood side panel lit from the side, its drilled dowel holes catching the light",
      "scatter-05.jpg": "Technical drawings for NEB: exploded assembly with its seven dowels, and dimensioned elevations",
      "scatter-06.png": "CAD render of the finished NEB flat-pack lounge chair with red cushions and a hardwood frame",
      "scatter-07.png": "CAD elevations of NEB in front, side and exploded views",
      "scatter-08.jpg": "Close detail of Baltic birch plywood, showing the face grain and the sanded edge"
    },
    /* gallery-05 cut 2026-10-02: near duplicate of gallery-02, and the orphan thumbnail.
       22 Dec 2026: the alpha render finals follow the July photos (SE01_NEB/03_Renders/Web, copied as they are):
       gallery-11..18 full shots (01 hero L21, 12 front, 02 side, 05 back 3/4, 10 exploded, 14 cutout, 07 cap, 21 caps),
       gallery-21..24 close-ups C1..C4. 24 L20 (the alternate hero Owen did not pick) is left out.
       Same day, Owen: "fewer images in the galleries, maybe 2-3 real 2-3 renders". Now 4 thumbnails, one row: photos
       gallery-01 (side) and gallery-03 (taken apart, flat-pack), renders gallery-11 (01 hero) and gallery-12 (12 front).
       No exploded render in the gallery (Owen: "the explode view can be seen in the web model").
       The picks are a GUESS. 23 Dec: the unused renders, close-ups and explode.mp4 moved out of projects/neb (not published)
       to _backup_originals/2026-12-22_neb_renders/unused_projects_neb; masters in SE01_NEB/03_Renders. Alts kept below for swaps.
       HERO: the photo stays (Owen 5 Dec: the page keeps Prototype 01 with its photos; GUESS for him to confirm).
       To make render 01 the hero, replace the array on the next line with the one on the line after it (no "gallery" label
       there on purpose: tools/make-project-pages.py reads the first such label, comments included). */
    gallery:   ["hero.jpg", "gallery-01.jpg", "gallery-03.jpg", "gallery-11.jpg", "gallery-12.jpg"],
 // render 01 as hero:   ["gallery-11.jpg", "hero.jpg", "gallery-01.jpg", "gallery-03.jpg", "gallery-12.jpg"],
    heroVideo: "",
    galleryVideo: "",                   // 23 Dec 2026: turntable.mp4 taken off (Owen: "remove the rotating shot"); file in _backup_originals/2026-12-23_neb_turntable_off
    model:     "",
    modelRender: "modelrender.glb",     // 22 Dec 2026: from SE01_NEB/03_Renders/Web/model.glb (alpha, floats, explode)
    modelV2:   "",
    mechanism: "",
    hiwVideo:  "",                      // 22 Dec 2026: explode.mp4 taken off (Owen: the 3D model shows the explode); file in _backup_originals (see gallery note)
    howItWorks:"Two Baltic birch plywood side panels lock onto seven shouldered hardwood dowels. Hex screws pull the panels against the shoulders and clamp the frame under tension, so it needs no glue and no hidden brackets.",
    howItWorksMore:"A low-back lounge chair for a living room, patio or office. The same two panels and seven dowels can be cut in other plywood and hardwood grades, so one design covers a range of prices.",
    components: [],
    process:   [
      { src:"scatter-01.jpg", col:"1 / 6",                     mt:0,   cap:"Parts, laid out" },
      /* scatter-02.jpg removed 2026-09-16: it was byte-identical to gallery-05.jpg
         (and to the unreferenced gallery-06.jpg), so the same shot of the dowel
         frame appeared twice on one page. It stays in the gallery, where it
         reads as a build shot, and is out of the process scatter. */
      /* 2026-10-02 image pass. Cut: scatter-03.webp (same photo as gallery-02),
         scatter-06.png (CAD render with a fake dark wood texture), scatter-07.png
         (CAD screenshot with the view cube showing). Placement rewritten for
         what the remaining files actually are. */
      { src:"scatter-04.jpg", bleed:"right", span:6, ar:"4/3", mt:60,  cap:"Side panel" },
      { src:"scatter-05.jpg", cut:true, col:"2 / 8",           mt:100, cap:"Drawings" },
      { src:"scatter-08.jpg", bleed:"right", span:4, ar:"3/4", mt:40,  cap:"Plywood grain" }
    ],
    processNotes:[],
    processText:"The challenge was a flat-pack that does not feel like one. The answer was getting the tension across the dowels right.",
    processMore:"The frame relies on seven dowels, each stepped down from 1.25 in to 1 in at its ends. Getting that tolerance took several rounds on a table saw jig before the final parts were cut on the CNC. The tension-clamped frame shows a flat-pack chair can be built to last.",
    processBottomMore:"",
    processVideo: "",
    v2:        "V2 replaces the seven dowels with three and a canvas sling, cutting weight, cost and assembly time.",
    v2More:    "",
    v2Video:   ""
  },

  "flow": {
    objects:   false,
    title:     "FLOW",
    kind:      "crossflow desk fan",
    made:      true,                   // 8 Dec 2026: built, so it shows Availability (opt-in)
    status:    "Alpha prototype",
    availability: "Not for sale yet. Ask to be told when it is.",
    exhibited: "IDS Toronto, 2025",
    code:      "H01.1",
    date:      "2025",
    teaser:    "Clean, quiet airflow in a continuous curtain.",
    summary:   "Most desk fans are noisy, spinning plastic discs. FLOW borrows the crossflow turbine from industrial HVAC and builds it into a steel cylinder you would want on your desk.",
    summaryMore:"",
    materials: "Sheet steel, PLA, rubber, reclaimed motor",
    lifecycle: "Two of its main materials were found, not bought. The turbine is a single printed part, so a damaged one can be printed again.",
    designTags:["Designed for disassembly", "Built from reclaimed parts"],
    size:      "4 in dia x 8 in tall",
    price:     "",
    variants:  [],
    /* ALT TEXT. What each photo actually shows, for screen readers and for
       image search - these photographs are the portfolio, and an empty alt
       tells both of them the image is decorative. Keyed by filename so the
       gallery and process arrays stay as they are. A file with no entry
       here falls back to the project title. */
    alt: {
      "gallery-01.jpg": "FLOW crossflow desk fan prototypes on a white plinth beside their spec card at IDS Toronto 2025",
      "gallery-02.jpg": "A single red FLOW crossflow desk fan photographed against a plain background",
      "gallery-03.jpg": "Three FLOW crossflow fans in a row, two in brushed steel and one painted red",
      "gallery-04.jpg": "Four FLOW fan bodies grouped together in brushed steel and painted red, seen from above",
      "hero.jpg": "The FLOW crossflow desk fan in red, a perforated steel cylinder with a folded side vane",
      "scatter-01.jpg": "Steel off-cuts and formed sheet on the workbench after rolling FLOW's fan bodies",
      "scatter-02.jpg": "Flat steel blanks with a rule and layout tools, marked out before rolling",
      "scatter-03.jpg": "Reference: the Braun HL 70 desk fan from 1971, a yellow crossflow fan on a clear stand, the precedent FLOW takes its cues from",
      "scatter-04.jpg": "FLOW's turbine printing on the bed of a 3D printer",
      "scatter-05.jpg": "Cut steel discs and sheet stock for FLOW laid out on the bench, including a perforated end cap",
      "scatter-06.jpg": "FLOW's motor and wiring assembled inside a rolled steel fan body",
      "scatter-07.jpg": "Two steel sheets marked out with FLOW's perforation drilling pattern",
      "scatter-08.jpg": "Rolled steel cylinders and end caps for FLOW grouped on the bench mid-assembly",
      "scatter-09.jpg": "Three perforated steel FLOW fan bodies standing together on the workbench",
      "scatter-10.jpg": "FLOW assembly in progress: fan bodies, a motor and hand tools beside a laptop showing the CAD model",
      "scatter-11.jpg": "Sheets of dark rubber gasket material on a cutting mat during FLOW's build",
      "scatter-12.jpg": "The finished FLOW crossflow desk fans lined up, alternating brushed steel and painted red"
    },
    gallery:   ["hero.jpg", "gallery-01.jpg", "gallery-04.jpg"],   // 2026-10-02: gallery-02 cut (same shot as the hero, 820px); gallery-03 swapped for the tighter gallery-04
    heroVideo: "",
    galleryVideo: "",
    model:     "",
    modelRender: "",
    modelV2:   "",
    mechanism: "mechanism.html",   // 2026-10-02: crossflow vs axial airflow, top-down section
    hiwVideo:  "",
    howItWorks:"A crossflow turbine runs the full height of the housing. Air is drawn in through the perforations, wraps around the turbine and leaves through the slot between the two plates as one flat curtain. A long turbine moves the same air at a lower speed than a small axial fan, so it is quieter.",
    howItWorksMore:"",
    components: [],
    process:   [
      /* 2026-10-02, pass 2 (Owen: simplify). 9 -> 7. Cut scatter-02 (blanks,
         same story as the off-cuts) and scatter-10 (cluttered modelling desk).
         The turbine print and the perforated sheets are now the two LARGE
         images (span 7); the rest sit smaller between them.
         scatter-03 is the BRAUN HL 70, shown as inspiration: showCap prints its
         caption under it so it is never read as a FLOW prototype. */
      { src:"scatter-04.jpg", bleed:"left",  span:7, ar:"1/1", mt:0,   cap:"Turbine, printing" },
      { src:"scatter-01.jpg", col:"9 / 13",                    mt:70,  cap:"Off-cuts" },
      { src:"scatter-03.jpg", col:"2 / 6",                     mt:110, cap:"Reference: Braun HL 70 desk fan, 1971", showCap:true },
      { src:"scatter-07.jpg", bleed:"right", span:7, ar:"4/3", mt:50,  cap:"Perforation pattern" },
      { src:"scatter-08.jpg", bleed:"left",  span:6, ar:"3/2", mt:90,  cap:"Rolled housings and turbine" },
      { src:"scatter-06.jpg", col:"9 / 13",                    mt:110, cap:"Reclaimed motor" },
      { src:"scatter-12.jpg", bleed:"full", ar:"2/1", mt:90, cap:"Brushed steel and painted red" }
    ],
    processNotes:[],
    processText:"FLOW was developed under a strict material brief: source three reused or found materials within a 3 km radius of home. A reclaimed motor and off-cut sheet steel dictated the structural parameters.",
    processMore:"The crossflow turbine set the form. An axial fan needs a wide round housing; a crossflow turbine lets the fan be a tall, narrow cylinder. The steel housing was cut, punched, formed and TIG welded by hand. Many turbine blades were modelled and printed to get the balance right, ending at a single-piece, support-free print that spins true.",
    processVideo: "",
    v2:        "V2 moves to a purpose-built motor and turbine. Once that core is right, the same mechanism drops into different housings without a redesign.",
    v2More:    "",
    v2Video:   ""
  },

  "halo": {
    objects:   true,
    title:     "HALO",
    kind:      "plasma lamp",
    made:      true,                   // 8 Dec 2026: built, so it shows Availability (opt-in)
    status:    "Alpha prototype",
    availability: "Not for sale yet. Ask to be told when it is.",
    exhibited: "",
    code:      "L02.1",
    date:      "2026",
    teaser:    "Noble gas, wirelessly ionized into light.",
    summary:   "HALO explores gas discharge physics for residential lighting. A high-frequency field, driven into a sealed glass orb, ionizes the noble gas inside into a glowing plasma. No wire or electrode touches the orb: it is light from a seemingly empty globe, and it feels like no other lamp.",
    summaryMore:"",
    materials: "Borosilicate glass, hardwood, plasma circuit",
    lifecycle: "The sealed orb lifts off its shelf. The electronics sit separately in the wooden base, so either can be replaced on its own.",
    designTags:[],
    size:      "8 x 4 x 4 in",
    price:     "",
    variants:  [],
    /* ALT TEXT. What each photo actually shows, for screen readers and for
       image search - these photographs are the portfolio, and an empty alt
       tells both of them the image is decorative. Keyed by filename so the
       gallery and process arrays stay as they are. A file with no entry
       here falls back to the project title. */
    alt: {
      "gallery-01.jpg": "The HALO plasma lamp glowing orange, ionized noble gas filling the glass sphere and washing the hardwood base in red light",
      "gallery-02.jpg": "HALO glowing orange-white on its cantilevered wooden shelf, beside the perforated wooden base that houses and ventilates its resonant inverter",
      "gallery-03.jpg": "HALO running cooler, a ring of white plasma suspended inside the clear borosilicate orb with no electrode touching it",
      "gallery-04.jpg": "HALO lit in daylight: the glass orb on a cantilevered wooden shelf projecting from the ventilated hardwood base",
      "hero.jpg": "HALO wireless plasma lamp lit red-orange in darkness, a borosilicate glass orb of plasma resting in its hardwood cradle",
      "scatter-01.jpg": "A hand-wound copper resonator coil held beside HALO's high-frequency driver electronics on the workbench",
      "scatter-03.jpg": "HALO's resonator coil energized on the bench, a ring of blue-white plasma forming above the windings"
    },
    gallery:   ["hero.jpg", "gallery-01.jpg", "gallery-02.jpg", "gallery-03.jpg", "gallery-04.jpg"],
    heroVideo: "demo.mp4",
    galleryVideo: "",
    model:     "",
    modelRender: "",
    modelV2:   "",
    mechanism: "",
    hiwVideo:  "",
    howItWorks:"A resonant inverter in the wooden base drives a coil cantilevered under the orb's shelf, and the low-pressure gas inside settles into a steady plasma glow.",
    howItWorksMore:"With the coil and electronics out of sight, only the glowing orb is left.",
    components: [],
    process:   [
      { src:"scatter-01.jpg", bleed:"right", span:7, ar:"3/2", mt:0,  cap:"Plasma toroid" },
      { src:"scatter-03.jpg", col:"1 / 7",            mt:80, cap:"Cove-mounted" }
    ],
    processNotes:[],
    processText:"The concept originated from a high-voltage science demonstration of a tokamak fusion reactor. The objective was to adapt this volatile plasma toroid generator into a stable, quiet residential light.",
    processMore:"The engineering challenge was packaging and heat. The off-the-shelf board was cluttered and ran hot. The compromise was ventilating the electronics without exposing the coil, so the orb reads as floating. The circuit was consolidated into a solid wood base with airflow routed through it.",
    processVideo: "",
    v2:        "Next is a custom PCB that puts the electronics and coil on one plane, and a base machined from a solid block of aluminum that doubles as a Faraday cage, because the high-frequency circuit interferes with everything near it.",
    v2More:    "",
    v2Video:   ""
  },

  /* LOOTS (live entry since 22 Dec 2026): built in 2025, 3D model from SE02_LOOTS/01_CAD (22 Dec 2026). No mechanism or video,
     so those sections are left out. Its instructions PDF is never linked (no build instructions on the site). */
  "loots": {
    objects:   true,
    title:     "LOOTS",
    kind:      "collapsible stool",
    made:      true,                   // 8 Dec 2026: built in 2025, so it keeps Availability (opt-in)
    status:    "Built",
    availability: "",                 // copy.txt has no AVAILABILITY line
    exhibited: "Design for Disassembly, 2025",   // shortened 7 Dec to fit a phone (full: Design for Disassembly Exhibition, April 2025)
    code:      "S02.1",
    date:      "2025",
    teaser:    "A stool that unscrews back into lumber.",
    summary:   "Most furniture is built to go together once. LOOTS is built to come apart. The stool uses two sizes of dimensional lumber, five different parts and straight cuts only, so it can be made with basic tools. It collapses into a top and two sides for storage or transport, and every part unscrews back to its original cut length to be used again.",
    summaryMore:"",
    materials: "Pine, steel screws",
    lifecycle: "Solid wood and steel screws, nothing else. Every part goes back to usable lumber when the stool is done.",
    designTags:[],
    size:      "17.5 x 12.75 x 18 in (445 x 324 x 457 mm)",
    price:     "",
    variants:  [],
    alt: {
      "hero.jpg": "The LOOTS stool in stained pine, seen from the front against a grey backdrop",
      "gallery-02.jpg": "The LOOTS stool from a three-quarter view, showing the rails at the ends of the top",
      "gallery-06.jpg": "Two drawings of the LOOTS stool side by side: assembled, and with the top lifted off its two sides",
      "gallery-11.jpg": "Render of the LOOTS stool in stained pine at three quarters, low sun crossing the wall and floor behind it",
      "gallery-12.jpg": "Exploded render of the LOOTS stool: four rails, the top panel, two side panels, four legs and the steel screws pulled apart",
      "gallery-13.jpg": "Render detail of the LOOTS stool: a corner where a leg meets two rails, with countersunk screw heads and dark end grain",
      "gallery-14.jpg": "Render of the LOOTS stool from the front, level with the floor, open between its two sides",
      "gallery-15.jpg": "Close-up render of the LOOTS stool top: the panel sitting flush inside its rails, a leg end showing at the corner",
      "scatter-02.jpg": "A small laser-cut model of the stool on a cutting mat, the parts list pencilled on its top",
      "gallery-05.jpg": "Four short 1x3 parts laid out on the bench, pre-drilled and unfinished",
      "scatter-03.jpg": "One side of the stool on the bench: a 1x12 panel screwed between two 1x3 legs",
      "scatter-01.jpg": "Inside the unfinished stool, upside down: the top panel seated between the two sides"
    },
    gallery:   ["hero.jpg", "gallery-02.jpg", "gallery-06.jpg", "gallery-11.jpg", "gallery-15.jpg"],   // Owen 22 Dec 2026: only the first two photos after the hero, then renders 01 and 07 (SE02_LOOTS/03_Renders/Web); no exploded render (gallery-12), the 3D model shows it. Keep at 4 thumbnails: the 3D model sits over a second row. Renders 21 (gallery-13), 12 (gallery-14) and the exploded gallery-12 moved 23 Dec to _backup_originals/2026-12-23_loots_unused_renders (not published; masters in SE02_LOOTS/03_Renders)
    heroVideo: "",
    galleryVideo: "",
    model:     "",
    modelRender: "modelrender.glb",     // 22 Dec 2026: from SE02_LOOTS/01_CAD/LOOTS_final.step
    modelUSDZ: "",
    modelV2:   "",
    mechanism: "",                    // MISSING: no mechanism graphic
    hiwVideo:  "",
    howItWorks:"Wood screws are the only fasteners. No glue, no brackets. Back the screws out and the stool is flat stock again.",
    howItWorksMore:"The parts align against each other and a flat surface, so no jig or clamps are needed. Every hole is pre-drilled to 1/8 in to keep the wood from splitting. The short edge of the top panel is sanded for a snug fit between the rails and sides, and the screws pull the joint tight.",
    components: [],
    process:   [
      { src:"scatter-02.jpg", col:"1 / 7",  ar:"4/3", mt:0, cap:"Laser-cut model" },
      { src:"gallery-05.jpg", col:"7 / 13", ar:"4/3", mt:0, cap:"Cut parts" },
      { src:"scatter-03.jpg", col:"1 / 7",  ar:"4/3", mt:0, cap:"One side" },
      { src:"scatter-01.jpg", col:"7 / 13", ar:"4/3", mt:0, cap:"Top and sides" }
    ],
    processNotes:[],
    processText:"The brief was design for disassembly. The goal was to keep lumber types and cuts to a minimum while still making a stool that collapses.",
    processMore:"The design came down to two lumber sizes, 1x3 and 1x12, and five parts, all cut square. The top is a 1x12 panel framed by 1x3 rails; each side is a 1x12 panel between two 1x3 legs. The result is sturdy, light and quick to line up. The open problem is offcut waste: a few feet of material is left over from each stool. A removable shelf made from the offcuts is the next step.",
    processBottomMore:"",
    processVideo: "",
    v2:        "",
    v2More:    "",
    v2Video:   ""
  },

  /* TAPE (live entry since 23 Dec 2026, Owen: "Switch it on"): rev J, all pictures are renders until the unit is built.
     Owed: photos, video, show name. Source AC02_TAPE. */
  "tape": {
    objects:   true,
    title:     "TAPE",
    made:      false,                  // rev J not built yet: no Availability section
    kind:      "modular tape dispenser",
    status:    "Alpha prototype",
    availability: "",
    exhibited: "",
    code:      "AC02.1",
    date:      "2026",
    teaser:    "Exactly as wide as the tapes you use.",
    summary:   "Most desks end up with one dispenser for each kind of tape. TAPE holds all of them in one frame. Every roll gets its own lane, a solid block of stacked acrylic, and the lanes bolt together between two clear side plates. Add a tape, add a lane.",
    summaryMore:"",
    materials: "Cast acrylic, Aluminum, Steel",
    lifecycle: "Cast acrylic, aluminum posts and a steel blade. The frame comes apart with thumb screws and a hex key, so a cracked plate, or a worn blade and its backer, can be replaced alone.",
    designTags:[],
    size:      "5.6 x 7.6 x 5.1 in (142 x 193 x 130 mm)",   // Desk frame
    price:     "",
    variants:  [],
    alt: {
      "hero.jpg":       "TAPE render: the three-lane desk frame in clear acrylic with office, packing and painter's tape, in window sunlight",
      "gallery-01.jpg": "TAPE render from the front: three rolls side by side between two clear side plates",
      "gallery-02.jpg": "TAPE render, close view of the toothed steel blade on its clear backer",
      "gallery-03.jpg": "TAPE render, close view of the axle end in its slot and the plug inside the roll",
      "gallery-04.jpg": "TAPE render of the three sizes together: Office, Desk and Shop",
      "gallery-05.jpg": "TAPE exploded render: side plates, stacked acrylic base, posts, thumb screws, blade and backer apart, with the three rolls lifted off on their axle",
      "gallery-06.jpg": "TAPE render on white: the three-lane desk frame with office, packing and painter's tape",
      "scatter-01.jpg": "Side profile study of the dispenser on a longer frame, the finger room between each roll and the blade dimensioned in red",
      "scatter-02.jpg": "Laser layout of the desk frame: side plates, stacked base sheets, plugs and spacers nested on one acrylic sheet"
    },
    gallery:   ["hero.jpg","gallery-01.jpg","gallery-02.jpg","gallery-03.jpg","gallery-04.jpg","gallery-05.jpg","gallery-06.jpg"],   // 22 Dec 2026: render finals, AC02_TAPE/03_Renders/Web (01 hero, 03 front, 04 blade, 05 axle end, 09 three sizes, 07 exploded, 08 cutout). OWED: photos of the built unit
    heroVideo: "",
    galleryVideo: "",
    model:     "",
    modelRender: "model-office.glb",  // the first of modelVersions (the one that opens)
    modelVersions: [                  // 23 Dec 2026 (Owen: scroll through the three sizes, the single roll first). AC02_TAPE/03_Renders/Web, Draco, baked light, "explode" in 2 stages
      { id:"office", name:"Office, 1 roll",  file:"model-office.glb" },
      { id:"desk",   name:"Desk, 3 rolls",   file:"modelrender.glb" },
      { id:"shop",   name:"Shop, 4 rolls",   file:"model-shop.glb" }
    ],
    modelUSDZ: "",
    modelV2:   "",
    mechanism: "mechanism.html",      // AC02_TAPE/06_Graphics/mechanism.html: the tape picker
    hiwVideo:  "",
    howItWorks:"Lanes join at five aluminum posts, end to end, and ten thumb screws close the plates. The axle is made from the same posts. It drops into a slot in each plate and lifts out with the rolls still on it.",
    howItWorksMore:"A toothed steel edge runs across every lane. It sits on a ledge in an acrylic backer that rests on the front post, so the force of tearing goes into the frame and not into the glue. Sprung acrylic plugs grip the inside of each cardboard core, from office tape on a 1 in core to duct tape on a 3 in core. A new lane needs a longer backer and blade; the plates, posts and blocks carry over.",
    components: [],
    process:   [ { src:"scatter-01.jpg", col:"1 / 7", mt:0, cap:"Side profile study" }, { src:"scatter-02.jpg", col:"8 / 13", mt:70, cap:"Laser layout, Desk frame" } ],
    processNotes:[],
    processText:"An early desk frame left about 15 mm (0.6 in) between the largest roll and the blade, too little to get a thumb in. The current frame is 28 mm (1.1 in) longer, and the same roll now leaves 31 mm (1.2 in).",
    processMore:"Early posts were inch sizes, trimmed on a lathe to match the acrylic. The current version is metric: a lane is a whole number of 6 mm sheets, and its posts are bought to add up to the same length, so nothing has to be trimmed. Laser cutting leaves a slight taper, so test coupons were cut to size every hole, slot and plug before the full sheets. The plugs are cut up to 1 mm (0.04 in) larger than the core and flex to fit.",
    processBottomMore:"",
    processVideo: "",
    v2:        "A serrated blade cut from stainless steel, and washable pads sized to each lane.",
    v2More:    "",
    v2Video:   ""
  }

};

/* THE ORDER OF THE PROJECTS (19 Nov 2026): the home page's order. The foot of a project page shows the
   one after it, round again from the last to the first (js/project.js "NEXT PROJECT"). */
const PROJECT_ORDER = ["trak", "neb", "omni", "halo", "flow", "loots", "tape"];
