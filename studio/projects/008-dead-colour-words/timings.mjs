// timings.mjs — 008 clock. Single source of timing truth.
// Generated from assets/segment-times.json by _gen_timings.mjs.
// Hard cuts; one licensed still per VO sentence (short sentences merge);
// roster recap at every chapter start; roster question + end card + CTA close.
export const FPS = 30; export const W = 1920; export const H = 1080; export const BAND_H = 203;
const TAIL = 6.5; const VO_END = 370.812; export const DUR = 377.312; export const FRAMES = 11319;
export const ITEMS = [
  {
    "key": "murrey",
    "dir": "01-murrey",
    "band": "Murrey: A Stained Word",
    "label": "Murrey",
    "color": "#6E2233"
  },
  {
    "key": "watchet",
    "dir": "02-watchet",
    "band": "Watchet: Berry, Not Port",
    "label": "Watchet",
    "color": "#8FB3CE"
  },
  {
    "key": "gridelin",
    "dir": "03-gridelin",
    "band": "Gridelin: Grey of Flax",
    "label": "Gridelin",
    "color": "#9A93A6"
  },
  {
    "key": "filemot",
    "dir": "04-filemot",
    "band": "Filemot: Dead Leaf",
    "label": "Filemot",
    "color": "#8C6B33"
  },
  {
    "key": "isabella",
    "dir": "05-isabella",
    "band": "Isabella: The Queen Myth",
    "label": "Isabella",
    "color": "#D9C6A3"
  },
  {
    "key": "puce",
    "dir": "06-puce",
    "band": "Puce: The Flea Colour",
    "label": "Puce",
    "color": "#7A3B4A"
  },
  {
    "key": "mazarine",
    "dir": "07-mazarine",
    "band": "Mazarine: Cardinal Blue",
    "label": "Mazarine",
    "color": "#1E2F6E"
  },
  {
    "key": "solferino",
    "dir": "08-solferino",
    "band": "Solferino: Battle Colour",
    "label": "Solferino",
    "color": "#A62B4E"
  },
  {
    "key": "mummy",
    "dir": "09-mummy",
    "band": "Mummy Brown: Real Pigment",
    "label": "Mummy",
    "color": "#6B4A2E"
  },
  {
    "key": "amaranth",
    "dir": "10-amaranth",
    "band": "Amaranth: Unfading",
    "label": "Amaranth",
    "color": "#7E1F3C"
  }
];
export const CHAPTERS = [
  {
    "id": "CH01",
    "kind": "intro",
    "label": "Hook",
    "start": 0,
    "end": 5.749,
    "band": null,
    "emblem": null,
    "color": null,
    "visuals": [
      {
        "kind": "roster",
        "start": 0,
        "end": 5.749,
        "allBright": true
      }
    ]
  },
  {
    "id": "CH02",
    "kind": "item",
    "label": "Murrey",
    "start": 5.749,
    "end": 38.915,
    "band": "Murrey: A Stained Word",
    "emblem": "murrey",
    "color": "#6E2233",
    "item": {
      "key": "murrey",
      "dir": "01-murrey",
      "band": "Murrey: A Stained Word",
      "label": "Murrey",
      "color": "#6E2233"
    },
    "visuals": [
      {
        "kind": "recap",
        "start": 5.749,
        "end": 8.672,
        "itemIndex": 0
      },
      {
        "kind": "still",
        "start": 8.852,
        "end": 13.225,
        "dir": "01-murrey",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": false
      },
      {
        "kind": "still",
        "start": 13.405,
        "end": 20.915,
        "dir": "01-murrey",
        "still": 1,
        "note": null,
        "variant": "close",
        "flip": true
      },
      {
        "kind": "still",
        "start": 21.095,
        "end": 24.359,
        "dir": "01-murrey",
        "still": 2,
        "note": "* heraldry's least enforceable rule",
        "variant": "left",
        "flip": false
      },
      {
        "kind": "still",
        "start": 24.539,
        "end": 30.853,
        "dir": "01-murrey",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": true
      },
      {
        "kind": "still",
        "start": 31.033,
        "end": 38.735,
        "dir": "01-murrey",
        "still": 4,
        "note": null,
        "variant": "top",
        "flip": false
      }
    ]
  },
  {
    "id": "CH03",
    "kind": "item",
    "label": "Watchet",
    "start": 38.915,
    "end": 61.989,
    "band": "Watchet: Berry, Not Port",
    "emblem": "watchet",
    "color": "#8FB3CE",
    "item": {
      "key": "watchet",
      "dir": "02-watchet",
      "band": "Watchet: Berry, Not Port",
      "label": "Watchet",
      "color": "#8FB3CE"
    },
    "visuals": [
      {
        "kind": "recap",
        "start": 38.915,
        "end": 39.811,
        "itemIndex": 1
      },
      {
        "kind": "still",
        "start": 39.991,
        "end": 44.812,
        "dir": "02-watchet",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": false
      },
      {
        "kind": "still",
        "start": 44.992,
        "end": 49.707,
        "dir": "02-watchet",
        "still": 1,
        "note": null,
        "variant": "close",
        "flip": true
      },
      {
        "kind": "still",
        "start": 49.887,
        "end": 54.964,
        "dir": "02-watchet",
        "still": 2,
        "note": "* the town is innocent",
        "variant": "left",
        "flip": false
      },
      {
        "kind": "still",
        "start": 55.144,
        "end": 58.92,
        "dir": "02-watchet",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": true
      },
      {
        "kind": "still",
        "start": 59.1,
        "end": 61.809,
        "dir": "02-watchet",
        "still": 4,
        "note": null,
        "variant": "top",
        "flip": false
      }
    ]
  },
  {
    "id": "CH04",
    "kind": "item",
    "label": "Gridelin",
    "start": 61.989,
    "end": 87.017,
    "band": "Gridelin: Grey of Flax",
    "emblem": "gridelin",
    "color": "#9A93A6",
    "item": {
      "key": "gridelin",
      "dir": "03-gridelin",
      "band": "Gridelin: Grey of Flax",
      "label": "Gridelin",
      "color": "#9A93A6"
    },
    "visuals": [
      {
        "kind": "recap",
        "start": 61.989,
        "end": 63.089,
        "itemIndex": 2
      },
      {
        "kind": "still",
        "start": 63.089,
        "end": 65.488,
        "dir": "03-gridelin",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": false
      },
      {
        "kind": "still",
        "start": 65.668,
        "end": 69.807,
        "dir": "03-gridelin",
        "still": 1,
        "note": null,
        "variant": "close",
        "flip": true
      },
      {
        "kind": "still",
        "start": 69.987,
        "end": 73.571,
        "dir": "03-gridelin",
        "still": 2,
        "note": "* flax had a whole era and we missed it",
        "variant": "left",
        "flip": false
      },
      {
        "kind": "still",
        "start": 73.751,
        "end": 81.879,
        "dir": "03-gridelin",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": true
      },
      {
        "kind": "still",
        "start": 82.059,
        "end": 86.837,
        "dir": "03-gridelin",
        "still": 4,
        "note": null,
        "variant": "top",
        "flip": false
      }
    ]
  },
  {
    "id": "CH05",
    "kind": "item",
    "label": "Filemot",
    "start": 87.017,
    "end": 115.672,
    "band": "Filemot: Dead Leaf",
    "emblem": "filemot",
    "color": "#8C6B33",
    "item": {
      "key": "filemot",
      "dir": "04-filemot",
      "band": "Filemot: Dead Leaf",
      "label": "Filemot",
      "color": "#8C6B33"
    },
    "visuals": [
      {
        "kind": "recap",
        "start": 87.017,
        "end": 88.11699999999999,
        "itemIndex": 3
      },
      {
        "kind": "still",
        "start": 88.117,
        "end": 90.601,
        "dir": "04-filemot",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": false
      },
      {
        "kind": "still",
        "start": 90.781,
        "end": 94.301,
        "dir": "04-filemot",
        "still": 1,
        "note": null,
        "variant": "close",
        "flip": true
      },
      {
        "kind": "still",
        "start": 94.481,
        "end": 101.351,
        "dir": "04-filemot",
        "still": 2,
        "note": "* the leaf is the receipt",
        "variant": "left",
        "flip": false
      },
      {
        "kind": "still",
        "start": 101.531,
        "end": 111.856,
        "dir": "04-filemot",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": true
      },
      {
        "kind": "still",
        "start": 112.036,
        "end": 115.492,
        "dir": "04-filemot",
        "still": 4,
        "note": null,
        "variant": "top",
        "flip": false
      }
    ]
  },
  {
    "id": "CH06",
    "kind": "item",
    "label": "Isabella",
    "start": 115.672,
    "end": 154.832,
    "band": "Isabella: The Queen Myth",
    "emblem": "isabella",
    "color": "#D9C6A3",
    "item": {
      "key": "isabella",
      "dir": "05-isabella",
      "band": "Isabella: The Queen Myth",
      "label": "Isabella",
      "color": "#D9C6A3"
    },
    "visuals": [
      {
        "kind": "recap",
        "start": 115.672,
        "end": 116.77199999999999,
        "itemIndex": 4
      },
      {
        "kind": "still",
        "start": 116.772,
        "end": 120.067,
        "dir": "05-isabella",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": false
      },
      {
        "kind": "still",
        "start": 120.247,
        "end": 130.401,
        "dir": "05-isabella",
        "still": 1,
        "note": null,
        "variant": "close",
        "flip": true
      },
      {
        "kind": "still",
        "start": 130.581,
        "end": 141.504,
        "dir": "05-isabella",
        "still": 2,
        "note": "* the queen is decoration",
        "variant": "left",
        "flip": false
      },
      {
        "kind": "still",
        "start": 141.684,
        "end": 143.689,
        "dir": "05-isabella",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": true
      },
      {
        "kind": "still",
        "start": 143.869,
        "end": 151.464,
        "dir": "05-isabella",
        "still": 4,
        "note": null,
        "variant": "top",
        "flip": false
      },
      {
        "kind": "still",
        "start": 151.644,
        "end": 154.652,
        "dir": "05-isabella",
        "still": 0,
        "note": null,
        "variant": "bottom",
        "flip": true
      }
    ]
  },
  {
    "id": "CH07",
    "kind": "item",
    "label": "Puce",
    "start": 154.832,
    "end": 189.853,
    "band": "Puce: The Flea Colour",
    "emblem": "puce",
    "color": "#7A3B4A",
    "item": {
      "key": "puce",
      "dir": "06-puce",
      "band": "Puce: The Flea Colour",
      "label": "Puce",
      "color": "#7A3B4A"
    },
    "visuals": [
      {
        "kind": "recap",
        "start": 154.832,
        "end": 155.932,
        "itemIndex": 5
      },
      {
        "kind": "still",
        "start": 155.932,
        "end": 164.069,
        "dir": "06-puce",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": false
      },
      {
        "kind": "still",
        "start": 164.249,
        "end": 167.833,
        "dir": "06-puce",
        "still": 1,
        "note": null,
        "variant": "close",
        "flip": true
      },
      {
        "kind": "still",
        "start": 168.013,
        "end": 173.197,
        "dir": "06-puce",
        "still": 2,
        "note": "* a flea walked so fashion could run",
        "variant": "left",
        "flip": false
      },
      {
        "kind": "still",
        "start": 173.377,
        "end": 176.855,
        "dir": "06-puce",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": true
      },
      {
        "kind": "still",
        "start": 177.035,
        "end": 185.163,
        "dir": "06-puce",
        "still": 4,
        "note": null,
        "variant": "top",
        "flip": false
      },
      {
        "kind": "still",
        "start": 185.343,
        "end": 189.673,
        "dir": "06-puce",
        "still": 1,
        "note": null,
        "variant": "bottom",
        "flip": true
      }
    ]
  },
  {
    "id": "CH08",
    "kind": "item",
    "label": "Mazarine",
    "start": 189.853,
    "end": 216.716,
    "band": "Mazarine: Cardinal Blue",
    "emblem": "mazarine",
    "color": "#1E2F6E",
    "item": {
      "key": "mazarine",
      "dir": "07-mazarine",
      "band": "Mazarine: Cardinal Blue",
      "label": "Mazarine",
      "color": "#1E2F6E"
    },
    "visuals": [
      {
        "kind": "recap",
        "start": 189.853,
        "end": 192.179,
        "itemIndex": 6
      },
      {
        "kind": "still",
        "start": 192.359,
        "end": 199.612,
        "dir": "07-mazarine",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": false
      },
      {
        "kind": "still",
        "start": 199.792,
        "end": 206.917,
        "dir": "07-mazarine",
        "still": 1,
        "note": null,
        "variant": "close",
        "flip": true
      },
      {
        "kind": "still",
        "start": 207.097,
        "end": 210.767,
        "dir": "07-mazarine",
        "still": 2,
        "note": "* the cardinal may be innocent",
        "variant": "left",
        "flip": false
      },
      {
        "kind": "still",
        "start": 210.947,
        "end": 216.536,
        "dir": "07-mazarine",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": true
      }
    ]
  },
  {
    "id": "CH09",
    "kind": "item",
    "label": "Solferino",
    "start": 216.716,
    "end": 248.068,
    "band": "Solferino: Battle Colour",
    "emblem": "solferino",
    "color": "#A62B4E",
    "item": {
      "key": "solferino",
      "dir": "08-solferino",
      "band": "Solferino: Battle Colour",
      "label": "Solferino",
      "color": "#A62B4E"
    },
    "visuals": [
      {
        "kind": "recap",
        "start": 216.716,
        "end": 217.816,
        "itemIndex": 7
      },
      {
        "kind": "still",
        "start": 217.816,
        "end": 226.252,
        "dir": "08-solferino",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": false
      },
      {
        "kind": "still",
        "start": 226.432,
        "end": 229.867,
        "dir": "08-solferino",
        "still": 1,
        "note": null,
        "variant": "close",
        "flip": true
      },
      {
        "kind": "still",
        "start": 230.047,
        "end": 233.737,
        "dir": "08-solferino",
        "still": 2,
        "note": "* the receipt is a battlefield",
        "variant": "left",
        "flip": false
      },
      {
        "kind": "still",
        "start": 233.917,
        "end": 237.011,
        "dir": "08-solferino",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": true
      },
      {
        "kind": "still",
        "start": 237.191,
        "end": 244.721,
        "dir": "08-solferino",
        "still": 4,
        "note": null,
        "variant": "top",
        "flip": false
      },
      {
        "kind": "still",
        "start": 244.901,
        "end": 247.888,
        "dir": "08-solferino",
        "still": 0,
        "note": null,
        "variant": "bottom",
        "flip": true
      }
    ]
  },
  {
    "id": "CH10",
    "kind": "item",
    "label": "Mummy",
    "start": 248.068,
    "end": 282.983,
    "band": "Mummy Brown: Real Pigment",
    "emblem": "mummy",
    "color": "#6B4A2E",
    "item": {
      "key": "mummy",
      "dir": "09-mummy",
      "band": "Mummy Brown: Real Pigment",
      "label": "Mummy",
      "color": "#6B4A2E"
    },
    "visuals": [
      {
        "kind": "recap",
        "start": 248.068,
        "end": 249.168,
        "itemIndex": 8
      },
      {
        "kind": "still",
        "start": 249.168,
        "end": 251.609,
        "dir": "09-mummy",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": false
      },
      {
        "kind": "still",
        "start": 251.789,
        "end": 260.216,
        "dir": "09-mummy",
        "still": 1,
        "note": null,
        "variant": "close",
        "flip": true
      },
      {
        "kind": "still",
        "start": 260.396,
        "end": 265.964,
        "dir": "09-mummy",
        "still": 2,
        "note": "* yes, actually",
        "variant": "left",
        "flip": false
      },
      {
        "kind": "still",
        "start": 266.144,
        "end": 272.181,
        "dir": "09-mummy",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": true
      },
      {
        "kind": "still",
        "start": 272.361,
        "end": 276.841,
        "dir": "09-mummy",
        "still": 4,
        "note": null,
        "variant": "top",
        "flip": false
      },
      {
        "kind": "still",
        "start": 277.021,
        "end": 282.803,
        "dir": "09-mummy",
        "still": 4,
        "note": null,
        "variant": "bottom",
        "flip": true
      }
    ]
  },
  {
    "id": "CH11",
    "kind": "item",
    "label": "Amaranth",
    "start": 282.983,
    "end": 306.645,
    "band": "Amaranth: Unfading",
    "emblem": "amaranth",
    "color": "#7E1F3C",
    "item": {
      "key": "amaranth",
      "dir": "10-amaranth",
      "band": "Amaranth: Unfading",
      "label": "Amaranth",
      "color": "#7E1F3C"
    },
    "visuals": [
      {
        "kind": "recap",
        "start": 282.983,
        "end": 286.161,
        "itemIndex": 9
      },
      {
        "kind": "still",
        "start": 286.341,
        "end": 290.48,
        "dir": "10-amaranth",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": false
      },
      {
        "kind": "still",
        "start": 290.66,
        "end": 297.337,
        "dir": "10-amaranth",
        "still": 1,
        "note": null,
        "variant": "close",
        "flip": true
      },
      {
        "kind": "still",
        "start": 297.517,
        "end": 300.525,
        "dir": "10-amaranth",
        "still": 2,
        "note": "* eternity, but make it washable",
        "variant": "left",
        "flip": false
      },
      {
        "kind": "still",
        "start": 300.705,
        "end": 306.465,
        "dir": "10-amaranth",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": true
      }
    ]
  },
  {
    "id": "CH12",
    "kind": "synthesis",
    "label": "Synthesis",
    "start": 306.645,
    "end": 377.312,
    "band": "What the Words Cost",
    "emblem": null,
    "color": null,
    "visuals": [
      {
        "kind": "roster",
        "start": 306.645,
        "end": 309.791,
        "allBright": true
      },
      {
        "kind": "still",
        "start": 309.971,
        "end": 314.621,
        "dir": "11-synthesis",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": false
      },
      {
        "kind": "still",
        "start": 314.801,
        "end": 317.255,
        "dir": "11-synthesis",
        "still": 1,
        "note": "* the receipt is the product",
        "variant": "close",
        "flip": true
      },
      {
        "kind": "still",
        "start": 317.435,
        "end": 320.549,
        "dir": "11-synthesis",
        "still": 2,
        "note": null,
        "variant": "left",
        "flip": false
      },
      {
        "kind": "still",
        "start": 320.729,
        "end": 324.057,
        "dir": "11-synthesis",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": true
      },
      {
        "kind": "still",
        "start": 324.237,
        "end": 328.397,
        "dir": "11-synthesis",
        "still": 4,
        "note": null,
        "variant": "top",
        "flip": false
      },
      {
        "kind": "roster",
        "start": 328.577,
        "end": 353.952,
        "anchors": [
          328.577,
          330.309,
          332.041,
          333.849,
          335.581,
          337.568,
          340.576,
          345.056,
          346.784,
          348.64
        ],
        "releaseAt": 354.152
      },
      {
        "kind": "still",
        "start": 354.132,
        "end": 363.284,
        "dir": "11-synthesis",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": true
      },
      {
        "kind": "still",
        "start": 363.464,
        "end": 367.731,
        "dir": "11-synthesis",
        "still": 4,
        "note": null,
        "variant": "top",
        "flip": false
      },
      {
        "kind": "end",
        "start": 367.911,
        "end": 372.212
      },
      {
        "kind": "cta",
        "start": 372.212,
        "end": 377.312
      }
    ]
  }
];
export const CUTS = [
  5.749,
  8.852,
  13.405,
  21.095,
  24.539,
  31.033,
  38.915,
  39.991,
  44.992,
  49.887,
  55.144,
  59.1,
  61.989,
  63.089,
  65.668,
  69.987,
  73.751,
  82.059,
  87.017,
  88.117,
  90.781,
  94.481,
  101.531,
  112.036,
  115.672,
  116.772,
  120.247,
  130.581,
  141.684,
  143.869,
  151.644,
  154.832,
  155.932,
  164.249,
  168.013,
  173.377,
  177.035,
  185.343,
  189.853,
  192.359,
  199.792,
  207.097,
  210.947,
  216.716,
  217.816,
  226.432,
  230.047,
  233.917,
  237.191,
  244.901,
  248.068,
  249.168,
  251.789,
  260.396,
  266.144,
  272.361,
  277.021,
  282.983,
  286.341,
  290.66,
  297.517,
  300.705,
  306.645,
  309.971,
  314.801,
  317.435,
  320.729,
  324.237,
  328.577,
  354.132,
  363.464,
  367.911
];
export const CHAPTER_STARTS = [
  0,
  5.749,
  38.915,
  61.989,
  87.017,
  115.672,
  154.832,
  189.853,
  216.716,
  248.068,
  282.983,
  306.645
];
export const PREVIEW = [
  [
    0.8,
    3.3
  ],
  [
    7.05,
    9.55
  ],
  [
    40.21,
    42.72
  ],
  [
    63.29,
    65.79
  ],
  [
    88.32,
    90.82
  ],
  [
    116.97,
    119.47
  ],
  [
    156.13,
    158.63
  ],
  [
    191.15,
    193.65
  ],
  [
    218.02,
    220.52
  ],
  [
    249.37,
    251.87
  ],
  [
    284.28,
    286.78
  ],
  [
    306.84,
    309.34
  ],
  [
    368.21,
    370.71
  ]
];
export const T = { format: 'flat-icon-explainer', W, H, FPS, DUR, FRAMES, bandH: BAND_H, segments: [
  {
    "id": "S01",
    "chapter": "hook",
    "label": "What if the colour you're wearing right now was named after something that no longer exists?",
    "start": 0.3,
    "dur": 5.269,
    "end": 5.569
  },
  {
    "id": "S02",
    "chapter": "murrey",
    "label": "Let's start with a colour that heraldry called a stain.",
    "start": 5.749,
    "dur": 2.923,
    "end": 8.672
  },
  {
    "id": "S03",
    "chapter": "murrey",
    "label": "Murrey: a dark mulberry red, named, obviously, after the mulberry.",
    "start": 8.852,
    "dur": 4.373,
    "end": 13.225
  },
  {
    "id": "S04",
    "chapter": "murrey",
    "label": "In early modern armory, murrey was listed as one of the stains: colours that supposedly marked a family with dishonour.",
    "start": 13.405,
    "dur": 7.509,
    "end": 20.915
  },
  {
    "id": "S05",
    "chapter": "murrey",
    "label": "There's just one problem. The paperwork barely exists.",
    "start": 21.095,
    "dur": 3.264,
    "end": 24.359
  },
  {
    "id": "S06",
    "chapter": "murrey",
    "label": "Heraldry handbooks repeat the rule, but actual coats of arms almost never use murrey as a punishment.",
    "start": 24.539,
    "dur": 6.315,
    "end": 30.853
  },
  {
    "id": "S07",
    "chapter": "murrey",
    "label": "So the word is a real trade record, a dye colour, wrapped around a story that was basically office politics for knights.",
    "start": 31.033,
    "dur": 7.701,
    "end": 38.735
  },
  {
    "id": "S08",
    "chapter": "watchet",
    "label": "Watchet.",
    "start": 38.915,
    "dur": 0.896,
    "end": 39.811
  },
  {
    "id": "S09",
    "chapter": "watchet",
    "label": "A pale blue, the colour of a cold winter sky or a very optimistic shirt.",
    "start": 39.991,
    "dur": 4.821,
    "end": 44.812
  },
  {
    "id": "S10",
    "chapter": "watchet",
    "label": "The internet will tell you it's named after the Somerset harbour town of Watchet.",
    "start": 44.992,
    "dur": 4.715,
    "end": 49.707
  },
  {
    "id": "S11",
    "chapter": "watchet",
    "label": "Cute story. The dictionary says it comes from whortleberry: the berry, not the port.",
    "start": 49.887,
    "dur": 5.077,
    "end": 54.964
  },
  {
    "id": "S12",
    "chapter": "watchet",
    "label": "The town got the credit because the word looks like it belongs there.",
    "start": 55.144,
    "dur": 3.776,
    "end": 58.92
  },
  {
    "id": "S13",
    "chapter": "watchet",
    "label": "That's not etymology. That's a rebrand.",
    "start": 59.1,
    "dur": 2.709,
    "end": 61.809
  },
  {
    "id": "S14",
    "chapter": "gridelin",
    "label": "Gridelin. From the French gris de lin: the grey of flax.",
    "start": 61.989,
    "dur": 3.499,
    "end": 65.488
  },
  {
    "id": "S15",
    "chapter": "gridelin",
    "label": "A dusty violet-grey, the colour of linen that has seen some things.",
    "start": 65.668,
    "dur": 4.139,
    "end": 69.807
  },
  {
    "id": "S16",
    "chapter": "gridelin",
    "label": "English borrowed it, used it for a while, and then let it go.",
    "start": 69.987,
    "dur": 3.584,
    "end": 73.571
  },
  {
    "id": "S17",
    "chapter": "gridelin",
    "label": "No queen, no battle, no scandal. Just a plant, a fabric, and a word that stopped being useful when the fabric trade moved on.",
    "start": 73.751,
    "dur": 8.128,
    "end": 81.879
  },
  {
    "id": "S18",
    "chapter": "gridelin",
    "label": "Gridelin is what happens to a colour name when nobody needs to sell it anymore.",
    "start": 82.059,
    "dur": 4.779,
    "end": 86.837
  },
  {
    "id": "S19",
    "chapter": "filemot",
    "label": "Filemot. Literally dead leaf. From the French feuille morte.",
    "start": 87.017,
    "dur": 3.584,
    "end": 90.601
  },
  {
    "id": "S20",
    "chapter": "filemot",
    "label": "A dull brown-yellow, the colour of a leaf that has given up.",
    "start": 90.781,
    "dur": 3.52,
    "end": 94.301
  },
  {
    "id": "S21",
    "chapter": "filemot",
    "label": "This one is weirdly honest: no monarch, no victory, no cardinal. Just a leaf, doing its final edit.",
    "start": 94.481,
    "dur": 6.869,
    "end": 101.351
  },
  {
    "id": "S22",
    "chapter": "filemot",
    "label": "The word turns up in nineteenth-century novels to describe old paper and old walls: the exact colour of a library that has been left alone with its thoughts.",
    "start": 101.531,
    "dur": 10.325,
    "end": 111.856
  },
  {
    "id": "S23",
    "chapter": "filemot",
    "label": "Filemot is the colour of forgetting, with a French accent.",
    "start": 112.036,
    "dur": 3.456,
    "end": 115.492
  },
  {
    "id": "S24",
    "chapter": "isabella",
    "label": "Isabella. A pale fawn, the colour of weak tea and expensive horses.",
    "start": 115.672,
    "dur": 4.395,
    "end": 120.067
  },
  {
    "id": "S25",
    "chapter": "isabella",
    "label": "The story goes that Queen Isabella of Castile vowed not to change her shift until Granada fell, and after eight months, the colour of that shift became a fashion.",
    "start": 120.247,
    "dur": 10.155,
    "end": 130.401
  },
  {
    "id": "S26",
    "chapter": "isabella",
    "label": "Great story. The Oxford English Dictionary points out the word was already in use before the later Siege of Ostend, and historians have knocked down the Granada version too.",
    "start": 130.581,
    "dur": 10.923,
    "end": 141.504
  },
  {
    "id": "S27",
    "chapter": "isabella",
    "label": "The real origin is unknown.",
    "start": 141.684,
    "dur": 2.005,
    "end": 143.689
  },
  {
    "id": "S28",
    "chapter": "isabella",
    "label": "The first recorded use is in Elizabeth the First's wardrobe inventory: one round gown of Isabella-colour satin.",
    "start": 143.869,
    "dur": 7.595,
    "end": 151.464
  },
  {
    "id": "S29",
    "chapter": "isabella",
    "label": "So the colour is real. The queen is decoration.",
    "start": 151.644,
    "dur": 3.008,
    "end": 154.652
  },
  {
    "id": "S30",
    "chapter": "puce",
    "label": "Puce. French for flea. A brownish purple, the colour of a flea, which is exactly the kind of name you get when you let the fabric trade name things.",
    "start": 154.832,
    "dur": 9.237,
    "end": 164.069
  },
  {
    "id": "S31",
    "chapter": "puce",
    "label": "Puce became a court colour in late eighteenth-century France.",
    "start": 164.249,
    "dur": 3.584,
    "end": 167.833
  },
  {
    "id": "S32",
    "chapter": "puce",
    "label": "It was said to be Marie Antoinette's favourite, although there are no portraits of her wearing it.",
    "start": 168.013,
    "dur": 5.184,
    "end": 173.197
  },
  {
    "id": "S33",
    "chapter": "puce",
    "label": "So even the flea colour got a fake celebrity endorsement.",
    "start": 173.377,
    "dur": 3.477,
    "end": 176.855
  },
  {
    "id": "S34",
    "chapter": "puce",
    "label": "Zola later described a dress as somewhere between puce and goose dung, which remains the most honest colour review in literature.",
    "start": 177.035,
    "dur": 8.128,
    "end": 185.163
  },
  {
    "id": "S35",
    "chapter": "puce",
    "label": "Puce is the colour of a bad idea that somehow became fashionable.",
    "start": 185.343,
    "dur": 4.331,
    "end": 189.673
  },
  {
    "id": "S36",
    "chapter": "mazarine",
    "label": "Mazarine. A deep, serious blue.",
    "start": 189.853,
    "dur": 2.325,
    "end": 192.179
  },
  {
    "id": "S37",
    "chapter": "mazarine",
    "label": "The story says it's named after Cardinal Mazarin, the French chief minister, or maybe the Duchesse de Mazarin.",
    "start": 192.359,
    "dur": 7.253,
    "end": 199.612
  },
  {
    "id": "S38",
    "chapter": "mazarine",
    "label": "The Oxford English Dictionary went looking for the receipt and couldn't find it. The word isn't even in French dictionaries.",
    "start": 199.792,
    "dur": 7.125,
    "end": 206.917
  },
  {
    "id": "S39",
    "chapter": "mazarine",
    "label": "So the cardinal may have got the credit for a colour he never named.",
    "start": 207.097,
    "dur": 3.669,
    "end": 210.767
  },
  {
    "id": "S40",
    "chapter": "mazarine",
    "label": "Which is very on-brand for a man whose job was making other people's money look legitimate.",
    "start": 210.947,
    "dur": 5.589,
    "end": 216.536
  },
  {
    "id": "S41",
    "chapter": "solferino",
    "label": "Solferino. A violent purple-red, born from aniline dye and named after the Battle of Solferino in 1859.",
    "start": 216.716,
    "dur": 9.536,
    "end": 226.252
  },
  {
    "id": "S42",
    "chapter": "solferino",
    "label": "This one is real. The battle was fought in northern Italy.",
    "start": 226.432,
    "dur": 3.435,
    "end": 229.867
  },
  {
    "id": "S43",
    "chapter": "solferino",
    "label": "The dye appeared around the same time. The colour took the name.",
    "start": 230.047,
    "dur": 3.691,
    "end": 233.737
  },
  {
    "id": "S44",
    "chapter": "solferino",
    "label": "It's the rare case where the receipt is a battlefield.",
    "start": 233.917,
    "dur": 3.093,
    "end": 237.011
  },
  {
    "id": "S45",
    "chapter": "solferino",
    "label": "And the battle had a second legacy: a Swiss businessman named Henry Dunant saw the aftermath and helped start the Red Cross.",
    "start": 237.191,
    "dur": 7.531,
    "end": 244.721
  },
  {
    "id": "S46",
    "chapter": "solferino",
    "label": "So the colour and the conscience came from the same place.",
    "start": 244.901,
    "dur": 2.987,
    "end": 247.888
  },
  {
    "id": "S47",
    "chapter": "mummy",
    "label": "Mummy brown. This is the one that sounds fake and isn't.",
    "start": 248.068,
    "dur": 3.541,
    "end": 251.609
  },
  {
    "id": "S48",
    "chapter": "mummy",
    "label": "For a couple of centuries, artists used a brown pigment made from ground mummies, human and sometimes cat, mixed with pitch and myrrh.",
    "start": 251.789,
    "dur": 8.427,
    "end": 260.216
  },
  {
    "id": "S49",
    "chapter": "mummy",
    "label": "It was popular with the Pre-Raphaelites. Delacroix used it. Edward Burne-Jones used it.",
    "start": 260.396,
    "dur": 5.568,
    "end": 265.964
  },
  {
    "id": "S50",
    "chapter": "mummy",
    "label": "And when Burne-Jones found out what was in the tube, he reportedly gave it a proper burial in the garden.",
    "start": 266.144,
    "dur": 6.037,
    "end": 272.181
  },
  {
    "id": "S51",
    "chapter": "mummy",
    "label": "By the twentieth century, the supply had dried up and the ethics had caught up.",
    "start": 272.361,
    "dur": 4.48,
    "end": 276.841
  },
  {
    "id": "S52",
    "chapter": "mummy",
    "label": "The colour didn't die because people stopped liking it. It died because the receipt was unbearable.",
    "start": 277.021,
    "dur": 5.781,
    "end": 282.803
  },
  {
    "id": "S53",
    "chapter": "amaranth",
    "label": "Amaranth. From the Greek amarantos: unfading.",
    "start": 282.983,
    "dur": 3.179,
    "end": 286.161
  },
  {
    "id": "S54",
    "chapter": "amaranth",
    "label": "A deep red-purple, named after a flower that was said never to wilt.",
    "start": 286.341,
    "dur": 4.139,
    "end": 290.48
  },
  {
    "id": "S55",
    "chapter": "amaranth",
    "label": "Milton put it in Paradise Lost: immortal amaranth, a flower that once in Paradise began to bloom.",
    "start": 290.66,
    "dur": 6.677,
    "end": 297.337
  },
  {
    "id": "S56",
    "chapter": "amaranth",
    "label": "The word promises permanence. The dye does not.",
    "start": 297.517,
    "dur": 3.008,
    "end": 300.525
  },
  {
    "id": "S57",
    "chapter": "amaranth",
    "label": "Amaranth is the perfect colour name: it sells you eternity, and then it fades in the wash.",
    "start": 300.705,
    "dur": 5.76,
    "end": 306.465
  },
  {
    "id": "S58",
    "chapter": "synthesis",
    "label": "So what's the pattern?",
    "start": 306.645,
    "dur": 1.429,
    "end": 308.075
  },
  {
    "id": "S59",
    "chapter": "synthesis",
    "label": "Four kinds of receipt.",
    "start": 308.255,
    "dur": 1.536,
    "end": 309.791
  },
  {
    "id": "S60",
    "chapter": "synthesis",
    "label": "Some colours are named for plants: mulberry, whortleberry, flax, dead leaf.",
    "start": 309.971,
    "dur": 4.651,
    "end": 314.621
  },
  {
    "id": "S61",
    "chapter": "synthesis",
    "label": "Some for animals: a flea, a horse.",
    "start": 314.801,
    "dur": 2.453,
    "end": 317.255
  },
  {
    "id": "S62",
    "chapter": "synthesis",
    "label": "Some for people and events: a cardinal, a battle.",
    "start": 317.435,
    "dur": 3.115,
    "end": 320.549
  },
  {
    "id": "S63",
    "chapter": "synthesis",
    "label": "And one for a promise: a flower that never dies.",
    "start": 320.729,
    "dur": 3.328,
    "end": 324.057
  },
  {
    "id": "S64",
    "chapter": "synthesis",
    "label": "The word survives as long as the trade, or the story, can pay for it.",
    "start": 324.237,
    "dur": 4.16,
    "end": 328.397
  },
  {
    "id": "S65",
    "chapter": "synthesis",
    "label": "Murrey lost its shame. Watchet lost its town. Gridelin lost its flax. Filemot lost its leaf. Isabella lost its queen.",
    "start": 328.577,
    "dur": 8.811,
    "end": 337.388
  },
  {
    "id": "S66",
    "chapter": "synthesis",
    "label": "Puce kept the flea, because the flea is funny. Mazarine kept the cardinal, even though the cardinal may be innocent. Solferino kept the battle. Mummy brown lost its supply. Amaranth kept the promise, which is the easiest thing in the world to keep selling.",
    "start": 337.568,
    "dur": 16.384,
    "end": 353.952
  },
  {
    "id": "S67",
    "chapter": "synthesis",
    "label": "Today we still name colours after places, foods, moods and people, and we still buy the story. The receipt is just printed on a paint chip now.",
    "start": 354.132,
    "dur": 9.152,
    "end": 363.284
  },
  {
    "id": "S68",
    "chapter": "synthesis",
    "label": "So the next time you pick a colour, ask who named it, and what they were selling.",
    "start": 363.464,
    "dur": 4.267,
    "end": 367.731
  },
  {
    "id": "S69",
    "chapter": "synthesis",
    "label": "The colour is real. The story is the product.",
    "start": 367.911,
    "dur": 2.901,
    "end": 370.812
  }
], items: ITEMS, chapters: CHAPTERS, cuts: CUTS, chapterStarts: CHAPTER_STARTS, preview: PREVIEW, fadeIn: [0, 0], fadeOut: [0, 0], maxHold: 9.0, minHold: 1.8 };
export default T;
