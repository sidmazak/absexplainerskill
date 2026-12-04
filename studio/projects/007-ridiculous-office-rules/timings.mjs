// timings.mjs — 007 clock. Single source of timing truth.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url));
const SEGS = JSON.parse(readFileSync(join(HERE, 'assets', 'segment-times.json'), 'utf8'));
export const FPS = 30; export const W = 1920; export const H = 1080; export const BAND_H = 203;
const TAIL=2.5; const VO_END=369.98; export const DUR=372.48; export const FRAMES=Math.round(DUR*FPS);
export const ITEMS = [
  {
    "key": "dress",
    "dir": "01-dress",
    "band": "The 44-Page Dress Code",
    "label": "Dress Code",
    "color": "#0B3D91"
  },
  {
    "key": "remote",
    "dir": "02-remote",
    "band": "The No-Remote Memo",
    "label": "No Remote",
    "color": "#D32F2F"
  },
  {
    "key": "look",
    "dir": "03-look",
    "band": "The Look Policy",
    "label": "Look Policy",
    "color": "#7B1FA2"
  },
  {
    "key": "heels",
    "dir": "04-heels",
    "band": "The Heel Mandate",
    "label": "Heel Mandate",
    "color": "#D81B60"
  },
  {
    "key": "inspect",
    "dir": "05-inspect",
    "band": "The $5 Day Inspectors",
    "label": "Inspectors",
    "color": "#6D4C41"
  },
  {
    "key": "orange",
    "dir": "06-orange",
    "band": "The Orange-Shirt Firing",
    "label": "Orange Shirt",
    "color": "#EF6C00"
  },
  {
    "key": "desk",
    "dir": "07-desk",
    "band": "The Clean-Desk Crackdown",
    "label": "Clean Desk",
    "color": "#4DD0E1"
  },
  {
    "key": "script",
    "dir": "08-script",
    "band": "The Scripted Smile",
    "label": "Scripted",
    "color": "#2E7D32"
  },
  {
    "key": "bathroom",
    "dir": "09-bathroom",
    "band": "The Break Leash",
    "label": "Break Leash",
    "color": "#FBC02D"
  },
  {
    "key": "birthday",
    "dir": "10-birthday",
    "band": "The Birthday Ban",
    "label": "Birthday Ban",
    "color": "#FFC107"
  }
];
export const CHAPTERS = [
  {
    "id": "CH01",
    "kind": "intro",
    "label": "Hook",
    "start": 0.0,
    "end": 17.2,
    "band": null,
    "emblem": null,
    "color": null,
    "visuals": [
      {
        "kind": "roster",
        "start": 0.0,
        "end": 17.2,
        "spots": [
          {
            "t": 2.0,
            "end": 3.2,
            "item": 0
          },
          {
            "t": 5.0,
            "end": 6.0,
            "item": 1
          },
          {
            "t": 8.0,
            "end": 9.0,
            "item": 2
          }
        ]
      }
    ]
  },
  {
    "id": "CH02",
    "kind": "item",
    "label": "Dress Code",
    "start": 17.2,
    "end": 48.62,
    "band": "The 44-Page Dress Code",
    "emblem": "dress",
    "color": "#0B3D91",
    "item": {
      "key": "dress",
      "dir": "01-dress",
      "band": "The 44-Page Dress Code",
      "label": "Dress Code",
      "color": "#0B3D91"
    },
    "visuals": [
      {
        "kind": "still",
        "start": 17.2,
        "end": 21.689,
        "dir": "01-dress",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": true,
        "item": {
          "key": "dress",
          "dir": "01-dress",
          "band": "The 44-Page Dress Code",
          "label": "Dress Code",
          "color": "#0B3D91"
        }
      },
      {
        "kind": "still",
        "start": 21.689,
        "end": 26.177,
        "dir": "01-dress",
        "still": 1,
        "note": "* 44 pages of beige anxiety",
        "variant": "close",
        "flip": false,
        "item": {
          "key": "dress",
          "dir": "01-dress",
          "band": "The 44-Page Dress Code",
          "label": "Dress Code",
          "color": "#0B3D91"
        }
      },
      {
        "kind": "still",
        "start": 26.177,
        "end": 30.666,
        "dir": "01-dress",
        "still": 2,
        "note": null,
        "variant": "left",
        "flip": false,
        "item": {
          "key": "dress",
          "dir": "01-dress",
          "band": "The 44-Page Dress Code",
          "label": "Dress Code",
          "color": "#0B3D91"
        }
      },
      {
        "kind": "still",
        "start": 30.666,
        "end": 35.154,
        "dir": "01-dress",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": false,
        "item": {
          "key": "dress",
          "dir": "01-dress",
          "band": "The 44-Page Dress Code",
          "label": "Dress Code",
          "color": "#0B3D91"
        }
      },
      {
        "kind": "still",
        "start": 35.154,
        "end": 39.643,
        "dir": "01-dress",
        "still": 0,
        "note": "* HR really said \"read the manual\"",
        "variant": "top",
        "flip": true,
        "item": {
          "key": "dress",
          "dir": "01-dress",
          "band": "The 44-Page Dress Code",
          "label": "Dress Code",
          "color": "#0B3D91"
        }
      },
      {
        "kind": "still",
        "start": 39.643,
        "end": 44.131,
        "dir": "01-dress",
        "still": 1,
        "note": null,
        "variant": "bottom",
        "flip": false,
        "item": {
          "key": "dress",
          "dir": "01-dress",
          "band": "The 44-Page Dress Code",
          "label": "Dress Code",
          "color": "#0B3D91"
        }
      },
      {
        "kind": "still",
        "start": 44.131,
        "end": 48.62,
        "dir": "01-dress",
        "still": 2,
        "note": null,
        "variant": "wide",
        "flip": false,
        "item": {
          "key": "dress",
          "dir": "01-dress",
          "band": "The 44-Page Dress Code",
          "label": "Dress Code",
          "color": "#0B3D91"
        }
      }
    ]
  },
  {
    "id": "CH03",
    "kind": "item",
    "label": "No Remote",
    "start": 48.62,
    "end": 80.66,
    "band": "The No-Remote Memo",
    "emblem": "remote",
    "color": "#D32F2F",
    "item": {
      "key": "remote",
      "dir": "02-remote",
      "band": "The No-Remote Memo",
      "label": "No Remote",
      "color": "#D32F2F"
    },
    "visuals": [
      {
        "kind": "still",
        "start": 48.62,
        "end": 53.197,
        "dir": "02-remote",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": true,
        "item": {
          "key": "remote",
          "dir": "02-remote",
          "band": "The No-Remote Memo",
          "label": "No Remote",
          "color": "#D32F2F"
        }
      },
      {
        "kind": "still",
        "start": 53.197,
        "end": 57.774,
        "dir": "02-remote",
        "still": 1,
        "note": "* come back to your assigned chair",
        "variant": "close",
        "flip": false,
        "item": {
          "key": "remote",
          "dir": "02-remote",
          "band": "The No-Remote Memo",
          "label": "No Remote",
          "color": "#D32F2F"
        }
      },
      {
        "kind": "still",
        "start": 57.774,
        "end": 62.351,
        "dir": "02-remote",
        "still": 2,
        "note": null,
        "variant": "left",
        "flip": false,
        "item": {
          "key": "remote",
          "dir": "02-remote",
          "band": "The No-Remote Memo",
          "label": "No Remote",
          "color": "#D32F2F"
        }
      },
      {
        "kind": "still",
        "start": 62.351,
        "end": 66.929,
        "dir": "02-remote",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": false,
        "item": {
          "key": "remote",
          "dir": "02-remote",
          "band": "The No-Remote Memo",
          "label": "No Remote",
          "color": "#D32F2F"
        }
      },
      {
        "kind": "still",
        "start": 66.929,
        "end": 71.506,
        "dir": "02-remote",
        "still": 0,
        "note": "* productivity, but make it visible",
        "variant": "top",
        "flip": true,
        "item": {
          "key": "remote",
          "dir": "02-remote",
          "band": "The No-Remote Memo",
          "label": "No Remote",
          "color": "#D32F2F"
        }
      },
      {
        "kind": "still",
        "start": 71.506,
        "end": 76.083,
        "dir": "02-remote",
        "still": 1,
        "note": null,
        "variant": "bottom",
        "flip": false,
        "item": {
          "key": "remote",
          "dir": "02-remote",
          "band": "The No-Remote Memo",
          "label": "No Remote",
          "color": "#D32F2F"
        }
      },
      {
        "kind": "still",
        "start": 76.083,
        "end": 80.66,
        "dir": "02-remote",
        "still": 2,
        "note": null,
        "variant": "wide",
        "flip": false,
        "item": {
          "key": "remote",
          "dir": "02-remote",
          "band": "The No-Remote Memo",
          "label": "No Remote",
          "color": "#D32F2F"
        }
      }
    ]
  },
  {
    "id": "CH04",
    "kind": "item",
    "label": "Look Policy",
    "start": 80.66,
    "end": 115.8,
    "band": "The Look Policy",
    "emblem": "look",
    "color": "#7B1FA2",
    "item": {
      "key": "look",
      "dir": "03-look",
      "band": "The Look Policy",
      "label": "Look Policy",
      "color": "#7B1FA2"
    },
    "visuals": [
      {
        "kind": "still",
        "start": 80.66,
        "end": 85.68,
        "dir": "03-look",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": true,
        "item": {
          "key": "look",
          "dir": "03-look",
          "band": "The Look Policy",
          "label": "Look Policy",
          "color": "#7B1FA2"
        }
      },
      {
        "kind": "still",
        "start": 85.68,
        "end": 90.7,
        "dir": "03-look",
        "still": 1,
        "note": "* the brand guide needed a lawyer",
        "variant": "close",
        "flip": false,
        "item": {
          "key": "look",
          "dir": "03-look",
          "band": "The Look Policy",
          "label": "Look Policy",
          "color": "#7B1FA2"
        }
      },
      {
        "kind": "still",
        "start": 90.7,
        "end": 95.72,
        "dir": "03-look",
        "still": 2,
        "note": null,
        "variant": "left",
        "flip": false,
        "item": {
          "key": "look",
          "dir": "03-look",
          "band": "The Look Policy",
          "label": "Look Policy",
          "color": "#7B1FA2"
        }
      },
      {
        "kind": "still",
        "start": 95.72,
        "end": 100.74,
        "dir": "03-look",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": false,
        "item": {
          "key": "look",
          "dir": "03-look",
          "band": "The Look Policy",
          "label": "Look Policy",
          "color": "#7B1FA2"
        }
      },
      {
        "kind": "still",
        "start": 100.74,
        "end": 105.76,
        "dir": "03-look",
        "still": 4,
        "note": "* not a dress code, a vibe assignment",
        "variant": "top",
        "flip": true,
        "item": {
          "key": "look",
          "dir": "03-look",
          "band": "The Look Policy",
          "label": "Look Policy",
          "color": "#7B1FA2"
        }
      },
      {
        "kind": "still",
        "start": 105.76,
        "end": 110.78,
        "dir": "03-look",
        "still": 5,
        "note": null,
        "variant": "bottom",
        "flip": false,
        "item": {
          "key": "look",
          "dir": "03-look",
          "band": "The Look Policy",
          "label": "Look Policy",
          "color": "#7B1FA2"
        }
      },
      {
        "kind": "still",
        "start": 110.78,
        "end": 115.8,
        "dir": "03-look",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": false,
        "item": {
          "key": "look",
          "dir": "03-look",
          "band": "The Look Policy",
          "label": "Look Policy",
          "color": "#7B1FA2"
        }
      }
    ]
  },
  {
    "id": "CH05",
    "kind": "item",
    "label": "Heel Mandate",
    "start": 115.8,
    "end": 147.66,
    "band": "The Heel Mandate",
    "emblem": "heels",
    "color": "#D81B60",
    "item": {
      "key": "heels",
      "dir": "04-heels",
      "band": "The Heel Mandate",
      "label": "Heel Mandate",
      "color": "#D81B60"
    },
    "visuals": [
      {
        "kind": "still",
        "start": 115.8,
        "end": 120.351,
        "dir": "04-heels",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": true,
        "item": {
          "key": "heels",
          "dir": "04-heels",
          "band": "The Heel Mandate",
          "label": "Heel Mandate",
          "color": "#D81B60"
        }
      },
      {
        "kind": "still",
        "start": 120.351,
        "end": 124.903,
        "dir": "04-heels",
        "still": 1,
        "note": "* pain is not a uniform",
        "variant": "close",
        "flip": false,
        "item": {
          "key": "heels",
          "dir": "04-heels",
          "band": "The Heel Mandate",
          "label": "Heel Mandate",
          "color": "#D81B60"
        }
      },
      {
        "kind": "still",
        "start": 124.903,
        "end": 129.454,
        "dir": "04-heels",
        "still": 2,
        "note": null,
        "variant": "left",
        "flip": false,
        "item": {
          "key": "heels",
          "dir": "04-heels",
          "band": "The Heel Mandate",
          "label": "Heel Mandate",
          "color": "#D81B60"
        }
      },
      {
        "kind": "still",
        "start": 129.454,
        "end": 134.006,
        "dir": "04-heels",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": false,
        "item": {
          "key": "heels",
          "dir": "04-heels",
          "band": "The Heel Mandate",
          "label": "Heel Mandate",
          "color": "#D81B60"
        }
      },
      {
        "kind": "still",
        "start": 134.006,
        "end": 138.557,
        "dir": "04-heels",
        "still": 4,
        "note": "* petition > dress code",
        "variant": "top",
        "flip": true,
        "item": {
          "key": "heels",
          "dir": "04-heels",
          "band": "The Heel Mandate",
          "label": "Heel Mandate",
          "color": "#D81B60"
        }
      },
      {
        "kind": "still",
        "start": 138.557,
        "end": 143.109,
        "dir": "04-heels",
        "still": 0,
        "note": null,
        "variant": "bottom",
        "flip": false,
        "item": {
          "key": "heels",
          "dir": "04-heels",
          "band": "The Heel Mandate",
          "label": "Heel Mandate",
          "color": "#D81B60"
        }
      },
      {
        "kind": "still",
        "start": 143.109,
        "end": 147.66,
        "dir": "04-heels",
        "still": 1,
        "note": null,
        "variant": "wide",
        "flip": false,
        "item": {
          "key": "heels",
          "dir": "04-heels",
          "band": "The Heel Mandate",
          "label": "Heel Mandate",
          "color": "#D81B60"
        }
      }
    ]
  },
  {
    "id": "CH06",
    "kind": "item",
    "label": "Inspectors",
    "start": 147.66,
    "end": 177.5,
    "band": "The $5 Day Inspectors",
    "emblem": "inspect",
    "color": "#6D4C41",
    "item": {
      "key": "inspect",
      "dir": "05-inspect",
      "band": "The $5 Day Inspectors",
      "label": "Inspectors",
      "color": "#6D4C41"
    },
    "visuals": [
      {
        "kind": "still",
        "start": 147.66,
        "end": 151.923,
        "dir": "05-inspect",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": true,
        "item": {
          "key": "inspect",
          "dir": "05-inspect",
          "band": "The $5 Day Inspectors",
          "label": "Inspectors",
          "color": "#6D4C41"
        }
      },
      {
        "kind": "still",
        "start": 151.923,
        "end": 156.186,
        "dir": "05-inspect",
        "still": 1,
        "note": "* surprise home inspection energy",
        "variant": "close",
        "flip": false,
        "item": {
          "key": "inspect",
          "dir": "05-inspect",
          "band": "The $5 Day Inspectors",
          "label": "Inspectors",
          "color": "#6D4C41"
        }
      },
      {
        "kind": "still",
        "start": 156.186,
        "end": 160.449,
        "dir": "05-inspect",
        "still": 2,
        "note": null,
        "variant": "left",
        "flip": false,
        "item": {
          "key": "inspect",
          "dir": "05-inspect",
          "band": "The $5 Day Inspectors",
          "label": "Inspectors",
          "color": "#6D4C41"
        }
      },
      {
        "kind": "still",
        "start": 160.449,
        "end": 164.711,
        "dir": "05-inspect",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": false,
        "item": {
          "key": "inspect",
          "dir": "05-inspect",
          "band": "The $5 Day Inspectors",
          "label": "Inspectors",
          "color": "#6D4C41"
        }
      },
      {
        "kind": "still",
        "start": 164.711,
        "end": 168.974,
        "dir": "05-inspect",
        "still": 0,
        "note": "* paycheck + vibe check",
        "variant": "top",
        "flip": true,
        "item": {
          "key": "inspect",
          "dir": "05-inspect",
          "band": "The $5 Day Inspectors",
          "label": "Inspectors",
          "color": "#6D4C41"
        }
      },
      {
        "kind": "still",
        "start": 168.974,
        "end": 173.237,
        "dir": "05-inspect",
        "still": 1,
        "note": null,
        "variant": "bottom",
        "flip": false,
        "item": {
          "key": "inspect",
          "dir": "05-inspect",
          "band": "The $5 Day Inspectors",
          "label": "Inspectors",
          "color": "#6D4C41"
        }
      },
      {
        "kind": "still",
        "start": 173.237,
        "end": 177.5,
        "dir": "05-inspect",
        "still": 2,
        "note": null,
        "variant": "wide",
        "flip": false,
        "item": {
          "key": "inspect",
          "dir": "05-inspect",
          "band": "The $5 Day Inspectors",
          "label": "Inspectors",
          "color": "#6D4C41"
        }
      }
    ]
  },
  {
    "id": "CH07",
    "kind": "item",
    "label": "Orange Shirt",
    "start": 177.5,
    "end": 203.86,
    "band": "The Orange-Shirt Firing",
    "emblem": "orange",
    "color": "#EF6C00",
    "item": {
      "key": "orange",
      "dir": "06-orange",
      "band": "The Orange-Shirt Firing",
      "label": "Orange Shirt",
      "color": "#EF6C00"
    },
    "visuals": [
      {
        "kind": "still",
        "start": 177.5,
        "end": 181.266,
        "dir": "06-orange",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": true,
        "item": {
          "key": "orange",
          "dir": "06-orange",
          "band": "The Orange-Shirt Firing",
          "label": "Orange Shirt",
          "color": "#EF6C00"
        }
      },
      {
        "kind": "still",
        "start": 181.266,
        "end": 185.031,
        "dir": "06-orange",
        "still": 1,
        "note": "* citrus was not a union",
        "variant": "close",
        "flip": false,
        "item": {
          "key": "orange",
          "dir": "06-orange",
          "band": "The Orange-Shirt Firing",
          "label": "Orange Shirt",
          "color": "#EF6C00"
        }
      },
      {
        "kind": "still",
        "start": 185.031,
        "end": 188.797,
        "dir": "06-orange",
        "still": 2,
        "note": null,
        "variant": "left",
        "flip": false,
        "item": {
          "key": "orange",
          "dir": "06-orange",
          "band": "The Orange-Shirt Firing",
          "label": "Orange Shirt",
          "color": "#EF6C00"
        }
      },
      {
        "kind": "still",
        "start": 188.797,
        "end": 192.563,
        "dir": "06-orange",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": false,
        "item": {
          "key": "orange",
          "dir": "06-orange",
          "band": "The Orange-Shirt Firing",
          "label": "Orange Shirt",
          "color": "#EF6C00"
        }
      },
      {
        "kind": "still",
        "start": 192.563,
        "end": 196.329,
        "dir": "06-orange",
        "still": 0,
        "note": "* outfit accidentally unionized",
        "variant": "top",
        "flip": true,
        "item": {
          "key": "orange",
          "dir": "06-orange",
          "band": "The Orange-Shirt Firing",
          "label": "Orange Shirt",
          "color": "#EF6C00"
        }
      },
      {
        "kind": "still",
        "start": 196.329,
        "end": 200.094,
        "dir": "06-orange",
        "still": 1,
        "note": null,
        "variant": "bottom",
        "flip": false,
        "item": {
          "key": "orange",
          "dir": "06-orange",
          "band": "The Orange-Shirt Firing",
          "label": "Orange Shirt",
          "color": "#EF6C00"
        }
      },
      {
        "kind": "still",
        "start": 200.094,
        "end": 203.86,
        "dir": "06-orange",
        "still": 2,
        "note": null,
        "variant": "wide",
        "flip": false,
        "item": {
          "key": "orange",
          "dir": "06-orange",
          "band": "The Orange-Shirt Firing",
          "label": "Orange Shirt",
          "color": "#EF6C00"
        }
      }
    ]
  },
  {
    "id": "CH08",
    "kind": "item",
    "label": "Clean Desk",
    "start": 203.86,
    "end": 234.82,
    "band": "The Clean-Desk Crackdown",
    "emblem": "desk",
    "color": "#4DD0E1",
    "item": {
      "key": "desk",
      "dir": "07-desk",
      "band": "The Clean-Desk Crackdown",
      "label": "Clean Desk",
      "color": "#4DD0E1"
    },
    "visuals": [
      {
        "kind": "still",
        "start": 203.86,
        "end": 208.283,
        "dir": "07-desk",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": true,
        "item": {
          "key": "desk",
          "dir": "07-desk",
          "band": "The Clean-Desk Crackdown",
          "label": "Clean Desk",
          "color": "#4DD0E1"
        }
      },
      {
        "kind": "still",
        "start": 208.283,
        "end": 212.706,
        "dir": "07-desk",
        "still": 1,
        "note": "* personality not approved",
        "variant": "close",
        "flip": false,
        "item": {
          "key": "desk",
          "dir": "07-desk",
          "band": "The Clean-Desk Crackdown",
          "label": "Clean Desk",
          "color": "#4DD0E1"
        }
      },
      {
        "kind": "still",
        "start": 212.706,
        "end": 217.129,
        "dir": "07-desk",
        "still": 2,
        "note": null,
        "variant": "left",
        "flip": false,
        "item": {
          "key": "desk",
          "dir": "07-desk",
          "band": "The Clean-Desk Crackdown",
          "label": "Clean Desk",
          "color": "#4DD0E1"
        }
      },
      {
        "kind": "still",
        "start": 217.129,
        "end": 221.551,
        "dir": "07-desk",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": false,
        "item": {
          "key": "desk",
          "dir": "07-desk",
          "band": "The Clean-Desk Crackdown",
          "label": "Clean Desk",
          "color": "#4DD0E1"
        }
      },
      {
        "kind": "still",
        "start": 221.551,
        "end": 225.974,
        "dir": "07-desk",
        "still": 0,
        "note": "* witness protection desk",
        "variant": "top",
        "flip": true,
        "item": {
          "key": "desk",
          "dir": "07-desk",
          "band": "The Clean-Desk Crackdown",
          "label": "Clean Desk",
          "color": "#4DD0E1"
        }
      },
      {
        "kind": "still",
        "start": 225.974,
        "end": 230.397,
        "dir": "07-desk",
        "still": 1,
        "note": null,
        "variant": "bottom",
        "flip": false,
        "item": {
          "key": "desk",
          "dir": "07-desk",
          "band": "The Clean-Desk Crackdown",
          "label": "Clean Desk",
          "color": "#4DD0E1"
        }
      },
      {
        "kind": "still",
        "start": 230.397,
        "end": 234.82,
        "dir": "07-desk",
        "still": 2,
        "note": null,
        "variant": "wide",
        "flip": false,
        "item": {
          "key": "desk",
          "dir": "07-desk",
          "band": "The Clean-Desk Crackdown",
          "label": "Clean Desk",
          "color": "#4DD0E1"
        }
      }
    ]
  },
  {
    "id": "CH09",
    "kind": "item",
    "label": "Scripted",
    "start": 234.82,
    "end": 266.92,
    "band": "The Scripted Smile",
    "emblem": "script",
    "color": "#2E7D32",
    "item": {
      "key": "script",
      "dir": "08-script",
      "band": "The Scripted Smile",
      "label": "Scripted",
      "color": "#2E7D32"
    },
    "visuals": [
      {
        "kind": "still",
        "start": 234.82,
        "end": 239.406,
        "dir": "08-script",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": true,
        "item": {
          "key": "script",
          "dir": "08-script",
          "band": "The Scripted Smile",
          "label": "Scripted",
          "color": "#2E7D32"
        }
      },
      {
        "kind": "still",
        "start": 239.406,
        "end": 243.991,
        "dir": "08-script",
        "still": 1,
        "note": "* legally required empathy",
        "variant": "close",
        "flip": false,
        "item": {
          "key": "script",
          "dir": "08-script",
          "band": "The Scripted Smile",
          "label": "Scripted",
          "color": "#2E7D32"
        }
      },
      {
        "kind": "still",
        "start": 243.991,
        "end": 248.577,
        "dir": "08-script",
        "still": 2,
        "note": null,
        "variant": "left",
        "flip": false,
        "item": {
          "key": "script",
          "dir": "08-script",
          "band": "The Scripted Smile",
          "label": "Scripted",
          "color": "#2E7D32"
        }
      },
      {
        "kind": "still",
        "start": 248.577,
        "end": 253.163,
        "dir": "08-script",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": false,
        "item": {
          "key": "script",
          "dir": "08-script",
          "band": "The Scripted Smile",
          "label": "Scripted",
          "color": "#2E7D32"
        }
      },
      {
        "kind": "still",
        "start": 253.163,
        "end": 257.749,
        "dir": "08-script",
        "still": 4,
        "note": "* GPS with benefits",
        "variant": "top",
        "flip": true,
        "item": {
          "key": "script",
          "dir": "08-script",
          "band": "The Scripted Smile",
          "label": "Scripted",
          "color": "#2E7D32"
        }
      },
      {
        "kind": "still",
        "start": 257.749,
        "end": 262.334,
        "dir": "08-script",
        "still": 0,
        "note": null,
        "variant": "bottom",
        "flip": false,
        "item": {
          "key": "script",
          "dir": "08-script",
          "band": "The Scripted Smile",
          "label": "Scripted",
          "color": "#2E7D32"
        }
      },
      {
        "kind": "still",
        "start": 262.334,
        "end": 266.92,
        "dir": "08-script",
        "still": 1,
        "note": null,
        "variant": "wide",
        "flip": false,
        "item": {
          "key": "script",
          "dir": "08-script",
          "band": "The Scripted Smile",
          "label": "Scripted",
          "color": "#2E7D32"
        }
      }
    ]
  },
  {
    "id": "CH10",
    "kind": "item",
    "label": "Break Leash",
    "start": 266.92,
    "end": 293.86,
    "band": "The Break Leash",
    "emblem": "bathroom",
    "color": "#FBC02D",
    "item": {
      "key": "bathroom",
      "dir": "09-bathroom",
      "band": "The Break Leash",
      "label": "Break Leash",
      "color": "#FBC02D"
    },
    "visuals": [
      {
        "kind": "still",
        "start": 266.92,
        "end": 270.769,
        "dir": "09-bathroom",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": true,
        "item": {
          "key": "bathroom",
          "dir": "09-bathroom",
          "band": "The Break Leash",
          "label": "Break Leash",
          "color": "#FBC02D"
        }
      },
      {
        "kind": "still",
        "start": 270.769,
        "end": 274.617,
        "dir": "09-bathroom",
        "still": 1,
        "note": "* biology needs a hall pass?",
        "variant": "close",
        "flip": false,
        "item": {
          "key": "bathroom",
          "dir": "09-bathroom",
          "band": "The Break Leash",
          "label": "Break Leash",
          "color": "#FBC02D"
        }
      },
      {
        "kind": "still",
        "start": 274.617,
        "end": 278.466,
        "dir": "09-bathroom",
        "still": 2,
        "note": null,
        "variant": "left",
        "flip": false,
        "item": {
          "key": "bathroom",
          "dir": "09-bathroom",
          "band": "The Break Leash",
          "label": "Break Leash",
          "color": "#FBC02D"
        }
      },
      {
        "kind": "still",
        "start": 278.466,
        "end": 282.314,
        "dir": "09-bathroom",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": false,
        "item": {
          "key": "bathroom",
          "dir": "09-bathroom",
          "band": "The Break Leash",
          "label": "Break Leash",
          "color": "#FBC02D"
        }
      },
      {
        "kind": "still",
        "start": 282.314,
        "end": 286.163,
        "dir": "09-bathroom",
        "still": 0,
        "note": "* stopwatch culture is wild",
        "variant": "top",
        "flip": true,
        "item": {
          "key": "bathroom",
          "dir": "09-bathroom",
          "band": "The Break Leash",
          "label": "Break Leash",
          "color": "#FBC02D"
        }
      },
      {
        "kind": "still",
        "start": 286.163,
        "end": 290.011,
        "dir": "09-bathroom",
        "still": 1,
        "note": null,
        "variant": "bottom",
        "flip": false,
        "item": {
          "key": "bathroom",
          "dir": "09-bathroom",
          "band": "The Break Leash",
          "label": "Break Leash",
          "color": "#FBC02D"
        }
      },
      {
        "kind": "still",
        "start": 290.011,
        "end": 293.86,
        "dir": "09-bathroom",
        "still": 2,
        "note": null,
        "variant": "wide",
        "flip": false,
        "item": {
          "key": "bathroom",
          "dir": "09-bathroom",
          "band": "The Break Leash",
          "label": "Break Leash",
          "color": "#FBC02D"
        }
      }
    ]
  },
  {
    "id": "CH11",
    "kind": "item",
    "label": "Birthday Ban",
    "start": 293.86,
    "end": 317.92,
    "band": "The Birthday Ban",
    "emblem": "birthday",
    "color": "#FFC107",
    "item": {
      "key": "birthday",
      "dir": "10-birthday",
      "band": "The Birthday Ban",
      "label": "Birthday Ban",
      "color": "#FFC107"
    },
    "visuals": [
      {
        "kind": "still",
        "start": 293.86,
        "end": 297.297,
        "dir": "10-birthday",
        "still": 0,
        "note": null,
        "variant": "wide",
        "flip": true,
        "item": {
          "key": "birthday",
          "dir": "10-birthday",
          "band": "The Birthday Ban",
          "label": "Birthday Ban",
          "color": "#FFC107"
        }
      },
      {
        "kind": "still",
        "start": 297.297,
        "end": 300.734,
        "dir": "10-birthday",
        "still": 1,
        "note": "* joy banned by policy",
        "variant": "close",
        "flip": false,
        "item": {
          "key": "birthday",
          "dir": "10-birthday",
          "band": "The Birthday Ban",
          "label": "Birthday Ban",
          "color": "#FFC107"
        }
      },
      {
        "kind": "still",
        "start": 300.734,
        "end": 304.171,
        "dir": "10-birthday",
        "still": 2,
        "note": null,
        "variant": "left",
        "flip": false,
        "item": {
          "key": "birthday",
          "dir": "10-birthday",
          "band": "The Birthday Ban",
          "label": "Birthday Ban",
          "color": "#FFC107"
        }
      },
      {
        "kind": "still",
        "start": 304.171,
        "end": 307.609,
        "dir": "10-birthday",
        "still": 3,
        "note": null,
        "variant": "right",
        "flip": false,
        "item": {
          "key": "birthday",
          "dir": "10-birthday",
          "band": "The Birthday Ban",
          "label": "Birthday Ban",
          "color": "#FFC107"
        }
      },
      {
        "kind": "still",
        "start": 307.609,
        "end": 311.046,
        "dir": "10-birthday",
        "still": 0,
        "note": "* spreadsheet says happy birthday",
        "variant": "top",
        "flip": true,
        "item": {
          "key": "birthday",
          "dir": "10-birthday",
          "band": "The Birthday Ban",
          "label": "Birthday Ban",
          "color": "#FFC107"
        }
      },
      {
        "kind": "still",
        "start": 311.046,
        "end": 314.483,
        "dir": "10-birthday",
        "still": 1,
        "note": null,
        "variant": "bottom",
        "flip": false,
        "item": {
          "key": "birthday",
          "dir": "10-birthday",
          "band": "The Birthday Ban",
          "label": "Birthday Ban",
          "color": "#FFC107"
        }
      },
      {
        "kind": "still",
        "start": 314.483,
        "end": 317.92,
        "dir": "10-birthday",
        "still": 2,
        "note": null,
        "variant": "wide",
        "flip": false,
        "item": {
          "key": "birthday",
          "dir": "10-birthday",
          "band": "The Birthday Ban",
          "label": "Birthday Ban",
          "color": "#FFC107"
        }
      }
    ]
  },
  {
    "id": "CH12",
    "kind": "synthesis",
    "label": "The Pattern",
    "start": 317.92,
    "end": 372.48,
    "band": "The Pattern",
    "emblem": "dress",
    "color": "#111111",
    "visuals": [
      {
        "kind": "roster",
        "start": 317.92,
        "end": 356.72,
        "anchors": [
          317.92,
          321.8,
          325.68,
          329.56,
          333.44,
          337.32,
          341.2,
          345.08,
          348.96,
          352.84
        ]
      },
      {
        "kind": "end",
        "start": 356.72,
        "end": 363.88
      },
      {
        "kind": "series",
        "start": 363.88,
        "end": 366.38
      },
      {
        "kind": "cta",
        "start": 366.38,
        "end": 372.48
      }
    ]
  }
];
export const CUTS = CHAPTERS.flatMap((c) => c.visuals.slice(1).map((v) => v.start));
export const CHAPTER_STARTS = CHAPTERS.map((c) => c.start);
export const PREVIEW = [[1.0, 3.5], [19.2, 21.7], [50.62, 53.12], [82.66, 85.16], [117.8, 120.3], [149.66, 152.16], [179.5, 182.0], [205.86, 208.36], [236.82, 239.32], [268.92, 271.42], [295.86, 298.36], [356.92, 359.42]];
export const T = { format:'flat-icon-explainer', W, H, FPS, DUR, FRAMES, bandH:BAND_H, segments:SEGS, items:ITEMS, chapters:CHAPTERS, cuts:CUTS, chapterStarts:CHAPTER_STARTS, preview:PREVIEW, fadeIn:[0,0], fadeOut:[0,0], maxHold:8.0, minHold:2.5 };
export default T;