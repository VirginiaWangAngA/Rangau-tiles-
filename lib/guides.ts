/**
 * Buying guides: one customer question per page, answered in full.
 *
 * Product names here are from the catalogue in components/ProductGrid.tsx. Prices are not on the
 * site, so no guide quotes one: a price question is answered with what drives the price and an
 * invitation to ask for today's figure.
 */

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface Guide {
  slug: string;
  /** The question, as the page's h1. */
  question: string;
  /** Search title; the layout adds " | Rangau Tiles". */
  title: string;
  description: string;
  answer: string;
  sections: GuideSection[];
}

export const GUIDES: Guide[] = [
  {
    slug: "how-to-measure-tiles-for-a-20-sqm-bathroom",
    question: "How to Measure How Many Tiles You Need for a 20 sqm Bathroom",
    title: "Measure Tiles Needed for a 20 sqm Bathroom",
    description:
      "Work out how many floor and wall tiles a 20 square metre bathroom needs: the sum, the 10% for cuts, and worked examples for 30x30, 40x40 and 60x60 tiles.",
    answer:
      "Divide the area by the area of one tile, then add 10% for cuts and breakages (15% for diagonal layouts or many corners). For a 20 sqm floor in 40x40 tiles: one tile is 0.16 sqm, so 20 ÷ 0.16 = 125 tiles, plus 10% = 138 tiles. Walls are measured separately.",
    sections: [
      {
        heading: "Step by step",
        bullets: [
          "Measure the length and width of the floor in metres and multiply them. A 5 m by 4 m bathroom is 20 sqm.",
          "For walls, multiply each wall's width by the height you will tile, add them up, and subtract doors and windows.",
          "Work out the area of one tile in square metres: a 40x40 cm tile is 0.4 × 0.4 = 0.16 sqm.",
          "Divide the area by the tile area to get the number of tiles.",
          "Add 10% for cuts, mistakes and a few spares for future repairs; 15% if you lay the tiles diagonally or the room has many corners.",
          "Round up to whole boxes. Check how many tiles, or how many square metres, a box of your chosen tile holds when you buy.",
        ],
      },
      {
        heading: "Worked examples for a 20 sqm floor",
        bullets: [
          "30x30 tiles (0.09 sqm each): 20 ÷ 0.09 = 223 tiles, plus 10% = 246 tiles.",
          "40x40 tiles (0.16 sqm each): 20 ÷ 0.16 = 125 tiles, plus 10% = 138 tiles.",
          "50x50 tiles (0.25 sqm each): 20 ÷ 0.25 = 80 tiles, plus 10% = 88 tiles.",
          "60x60 tiles (0.36 sqm each): 20 ÷ 0.36 = 56 tiles, plus 10% = 62 tiles.",
        ],
      },
      {
        heading: "Walls: a worked example",
        paragraphs: [
          "A bathroom 5 m by 4 m has walls 18 m long in total. Tiled to 2.4 m high, that is 18 × 2.4 = 43.2 sqm, less about 1.6 sqm for a door: 41.6 sqm. In 25x40 wall tiles (0.1 sqm each) that is 416 tiles, plus 10% = 458 tiles. In 30x60 wall tiles, such as our Micasso wall range (0.18 sqm each), it is 232 tiles, plus 10% = 256.",
        ],
      },
      {
        heading: "Do not forget",
        bullets: [
          "Tile adhesive and grout: tell us the area and the tile size and we will work out the bags you need.",
          "Buy all your tiles from the same batch, so the shade matches. Keep the box labels.",
          "Bring your measurements to our Ongata Rongai showroom, or send them to us, and we will check the quantities before you buy.",
        ],
      },
    ],
  },
  {
    slug: "ceramic-vs-porcelain-tiles-living-room-renovation-kenya",
    question: "Ceramic or Porcelain Tiles for a Living Room Renovation in Kenya: How They Compare",
    title: "Ceramic vs Porcelain Tiles for a Living Room in Kenya",
    description:
      "How ceramic and porcelain tiles compare for a Kenyan living room: durability, water absorption, look, laying and why porcelain usually costs more.",
    answer:
      "Porcelain tiles are denser and harder than ceramic, absorb almost no water and stand up better to heavy traffic, so they last longer in a busy living room; they usually cost more per square metre and are harder to cut. Ceramic tiles are lighter, easier to lay and cheaper, and are perfectly good for a living room with normal household traffic.",
    sections: [
      {
        heading: "How they differ",
        bullets: [
          "Material: porcelain is made from finer clay fired at a higher temperature, which makes it denser and less porous.",
          "Durability: porcelain resists chips and wear better. A chip in a through-body porcelain tile shows the same colour underneath.",
          "Water: porcelain absorbs very little water, so it suits verandas and outdoor areas too; ceramic is for indoor use.",
          "Cutting and laying: ceramic is easier to cut and lay; porcelain needs a good cutter and a strong adhesive.",
          "Cost: porcelain usually costs more per square metre, and laying it can cost more too.",
        ],
      },
      {
        heading: "Which suits a living room?",
        paragraphs: [
          "For a family living room with children, pets or a door to the garden, porcelain is worth the extra: it keeps its finish for longer. For a quieter room, ceramic gives you the same range of looks for less. Large formats such as 60x60 make a living room look bigger and leave fewer grout lines; 40x40 and 50x50 are easier to lay on floors that are not perfectly level.",
          "Matte or textured finishes hide dust and are less slippery; glossy finishes reflect light and look brighter, but show marks.",
        ],
      },
      {
        heading: "Prices",
        paragraphs: [
          "Tile prices change with the size, the finish and the stock we have. Call or WhatsApp us with the size of the room and we will give you today's prices for both ceramic and porcelain, with the adhesive and grout to go with them.",
        ],
      },
    ],
  },
  {
    slug: "durable-cement-and-tile-adhesives-for-high-traffic-areas",
    question: "Durable Cement and Tile Adhesives for High-Traffic Areas in a Kenyan Home",
    title: "Durable Cement and Adhesives for High-Traffic Areas",
    description:
      "Which cement and tile adhesive to use for kitchens, corridors, verandas and stairs in a Kenyan home, and why a proper tile adhesive beats sand and cement.",
    answer:
      "For tiles in busy areas such as corridors, kitchens, stairs and verandas, fix them with a proper tile adhesive rather than a sand-and-cement mix: it bonds better and fills under the whole tile, so tiles do not sound hollow or crack under load. Use a high-strength cement for the screed or slab underneath.",
    sections: [
      {
        heading: "Tile adhesives we stock",
        bullets: [
          "Eurofix Tile Adhesive and Citifix Tile Adhesive: for ceramic, porcelain, granite and marble tiles on floors and walls.",
          "Eurofix Granite & Marble Adhesive and Citifix Granite Adhesive: high-strength bonds for heavy stone and large tiles, the choice for the hardest-wearing floors.",
          "Eurofix WallMaster: for walls, where tiles must hold on a vertical surface.",
          "Eurofix Interior Plus: for indoor floors and walls.",
        ],
      },
      {
        heading: "Cement for the base",
        paragraphs: [
          "The tiles are only as strong as the floor under them. For slabs, screeds and stairs that carry heavy loads, a stronger class of cement such as KP-Platinum gives the strength needed for structural work. For plastering and general building, the pozzolana blends KP-Gold and KP-Silver give good bonding and a lower heat of hydration, which reduces cracking as the concrete cures.",
        ],
      },
      {
        heading: "Grout",
        paragraphs: [
          "Finish with a proper tile grout, such as Eurofix Grout or Citifix Tile Grout, rather than plain cement: it fills the joints tightly, resists cracking and keeps dirt and water out of busy floors.",
        ],
      },
      {
        heading: "Tips for floors that last",
        bullets: [
          "Choose porcelain or a hard-wearing floor tile for areas with heavy foot traffic.",
          "Spread the adhesive with a notched trowel and press each tile so it is fully bedded, with no hollow spots.",
          "Leave the floor to set before walking on it, as the adhesive bag directs, and longer before heavy furniture goes back.",
          "Ask us how many bags of adhesive and grout your area needs.",
        ],
      },
    ],
  },
  {
    slug: "eco-friendly-ceramic-tiles-residential-project-nairobi",
    question: "Eco-Friendly Ceramic Tiles Suitable for a Residential Project in Nairobi",
    title: "Eco-Friendly Ceramic Tiles for a Residential Project",
    description:
      "What makes a tile choice more environmentally friendly for a Nairobi home: durable tiles, light colours, lower-carbon cement, and buying the right quantity.",
    answer:
      "Ceramic and porcelain tiles are made from natural clay and minerals, last for decades and need no chemical sealants, which makes them one of the more sustainable floor and wall finishes for a home. The greenest choice is a durable tile you will not replace, bought in the right quantity and laid with a lower-carbon cement.",
    sections: [
      {
        heading: "What makes a tile choice greener",
        bullets: [
          "Durability: a tile that lasts 30 years or more avoids the waste and energy of replacing it. Porcelain and good floor tiles last longest.",
          "Easy cleaning: glazed tiles clean with water and a mild detergent, with no polishes or sealants.",
          "Light colours: light, glossy wall tiles such as our white Micasso wall tiles reflect daylight, so rooms need less artificial light.",
          "Cool floors: tiled floors stay cool in Nairobi's warm afternoons, without fans.",
          "The right quantity: measure carefully and add only the 10% you need for cuts, so little goes to waste. See our guide to [measuring tiles](/guides/how-to-measure-tiles-for-a-20-sqm-bathroom).",
        ],
      },
      {
        heading: "Lower-carbon cement",
        paragraphs: [
          "Cement is the biggest source of carbon in most building projects. Blended cements that replace part of the clinker with natural pozzolana and limestone, such as KP-Gold and KP-Silver, use less clinker per bag. KP-Diamond is made for high-strength mixes that need less cement and emit less carbon dioxide.",
        ],
      },
      {
        heading: "Water-saving sanitaryware",
        paragraphs: [
          "Our toilets have a waterfall flush designed for good performance with less water, and our showers are designed for water efficiency. See the [sanitaryware range](/sanitaryware).",
        ],
      },
    ],
  },
  {
    slug: "wall-tiles-for-a-modern-kitchen-nairobi",
    question: "Types of Wall Tiles Available for a Modern Kitchen in Nairobi",
    title: "Wall Tiles for a Modern Kitchen in Nairobi",
    description:
      "The wall tiles we stock for a modern kitchen in Nairobi: 25x40 wall tiles and 30x60 glossy Micasso tiles in white, grey and patterned finishes, and how to choose.",
    answer:
      "For a modern kitchen we stock 25x40 cm ceramic wall tiles in plain and patterned designs, and 30x60 cm glossy Micasso wall tiles in glacier white, classic white and grey. Glossy finishes are the usual choice behind the cooker and sink: they wipe clean easily and reflect light, making the kitchen look bigger.",
    sections: [
      {
        heading: "What we stock",
        bullets: [
          "25x40 wall tiles: our largest wall range, in plain colours and patterns, easy to lay and good value for full-height kitchen walls.",
          "Micasso 30x60 wall tiles: larger tiles with fewer grout lines, for a sleek modern look. MCP 36002K (glacier white, glossy), MCP 36006K (classic white, glossy), MCP 36011K (glossy) and MCP 36007K (grey, inkjet glazed, 8 pieces per box).",
        ],
      },
      {
        heading: "Choosing kitchen wall tiles",
        bullets: [
          "Glossy over matte behind the cooker and sink: grease and splashes wipe off.",
          "Larger tiles mean fewer grout lines to clean.",
          "White and light grey keep a small kitchen bright; one patterned row or a feature wall adds interest without overwhelming it.",
          "Use a wall adhesive such as Eurofix WallMaster so tiles hold firmly on vertical surfaces.",
          "Match the floor: a matte floor tile from the same colour family ties the room together.",
        ],
      },
      {
        heading: "See them in person",
        paragraphs: [
          "Colours look different on screen. Visit our showroom on Magadi Road in Ongata Rongai, next to the Ole Kasasi police station, to see the tiles side by side, or browse the wall tiles on our [home page](/).",
        ],
      },
    ],
  },
  {
    slug: "modern-sanitaryware-designs-for-new-homes-rongai",
    question: "Modern Sanitaryware Designs Popular for New Homes in Rongai",
    title: "Modern Sanitaryware Designs for New Homes in Rongai",
    description:
      "Modern toilets, basins, cabinets, mirrors, showers and taps for a new home in Rongai: what is popular, and what to think about when you choose.",
    answer:
      "Popular choices for new homes are toilets with an easy-clean glaze and a water-saving flush, wall-mounted basins or a basin set into a vanity cabinet, a framed mirror, and a modern shower set with matching taps. We stock all of these at our Ongata Rongai showroom.",
    sections: [
      {
        heading: "What we stock",
        bullets: [
          "Toilets: ceramic toilets with an instant-clean glaze and a waterfall flush that saves water.",
          "Basins: pedestal basins for a classic look, and wall-mounted basins that leave the floor clear and make a small bathroom feel larger.",
          "Bathroom cabinets: vanity units with storage under the basin, in a choice of sizes and finishes.",
          "Mirrors: modern mirrors with refined framing to match.",
          "Showers and taps: shower sets, basin faucets and kitchen faucets, with kitchen sinks to go with them.",
        ],
      },
      {
        heading: "What makes a bathroom feel modern",
        bullets: [
          "Clean lines and fewer pieces: a vanity cabinet replaces a basin and a separate cupboard.",
          "Fittings off the floor, such as wall-mounted basins, which make cleaning easier.",
          "One finish for all the metal: taps, shower and accessories that match.",
          "Large wall tiles with few grout lines: see our [kitchen and bathroom wall tiles](/guides/wall-tiles-for-a-modern-kitchen-nairobi).",
        ],
      },
      {
        heading: "Before you buy",
        paragraphs: [
          "Check the toilet's outlet type and the distance from the wall to the drain before choosing, and plan the plumbing for a wall-mounted basin before the walls are tiled. Bring your plans to the showroom and we will help you match pieces that fit. Browse the full [sanitaryware range](/sanitaryware).",
        ],
      },
    ],
  },
];
