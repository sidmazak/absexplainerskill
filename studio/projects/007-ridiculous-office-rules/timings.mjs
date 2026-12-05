// timings.mjs — 007 clock. Single source of timing truth.
// Re-timed 5 Dec 2026: curiosity-question hook (0.30–3.16 s), first item at 3.81 s,
// chapter-start roster recaps, chapter bands land before the naming word,
// synthesis roster highlights follow the spoken item names. The hook asks the
// film's larger question; it never restates the episode title.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = dirname(fileURLToPath(import.meta.url));
const SEGS = JSON.parse(readFileSync(join(HERE, 'assets', 'segment-times.json'), 'utf8'));
export const FPS = 30; export const W = 1920; export const H = 1080; export const BAND_H = 203;
const TAIL = 2.5; const VO_END = 358.17; export const DUR = 360.67; export const FRAMES = Math.round(DUR * FPS);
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
    "start": 0,
    "end": 3.81,
    "band": null,
    "emblem": null,
    "color": null,
    "visuals": [
      {
        "kind": "roster",
        "start": 0,
        "end": 3.81,
        "allBright": true
      }
    ]
  },
  {
    "id": "CH02",
    "kind": "item",
    "label": "Dress Code",
    "start": 3.81,
    "end": 35.63,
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
        "kind": "recap",
        "start": 3.81,
        "end": 5.41,
        "itemIndex": 0
      },
      {
        "kind": "still",
        "start": 5.41,
        "end": 9.88,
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
        "start": 9.88,
        "end": 14.37,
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
        "start": 14.37,
        "end": 18.86,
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
        "start": 18.86,
        "end": 23.34,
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
        "start": 23.34,
        "end": 27.83,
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
        "start": 27.83,
        "end": 32.32,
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
        "start": 32.32,
        "end": 35.63,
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
    "start": 35.63,
    "end": 68.61,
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
        "kind": "recap",
        "start": 35.63,
        "end": 37.23,
        "itemIndex": 1
      },
      {
        "kind": "still",
        "start": 37.23,
        "end": 41.39,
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
        "start": 41.39,
        "end": 45.96,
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
        "start": 45.96,
        "end": 50.54,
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
        "start": 50.54,
        "end": 55.12,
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
        "start": 55.12,
        "end": 59.7,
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
        "start": 59.7,
        "end": 64.27,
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
        "start": 64.27,
        "end": 68.61,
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
    "start": 68.61,
    "end": 103.23,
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
        "kind": "recap",
        "start": 68.61,
        "end": 70.21,
        "itemIndex": 2
      },
      {
        "kind": "still",
        "start": 70.21,
        "end": 73.87,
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
        "start": 73.87,
        "end": 78.89,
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
        "start": 78.89,
        "end": 83.91,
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
        "start": 83.91,
        "end": 88.93,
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
        "start": 88.93,
        "end": 93.95,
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
        "start": 93.95,
        "end": 98.97,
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
        "start": 98.97,
        "end": 103.23,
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
    "start": 103.23,
    "end": 135.17,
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
        "kind": "recap",
        "start": 103.23,
        "end": 104.83,
        "itemIndex": 3
      },
      {
        "kind": "still",
        "start": 104.83,
        "end": 108.54,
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
        "start": 108.54,
        "end": 113.09,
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
        "start": 113.09,
        "end": 117.64,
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
        "start": 117.64,
        "end": 122.2,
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
        "start": 122.2,
        "end": 126.75,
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
        "start": 126.75,
        "end": 131.3,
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
        "start": 131.3,
        "end": 135.17,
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
    "start": 135.17,
    "end": 164.81,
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
        "kind": "recap",
        "start": 135.17,
        "end": 136.77,
        "itemIndex": 4
      },
      {
        "kind": "still",
        "start": 136.77,
        "end": 140.11,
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
        "start": 140.11,
        "end": 144.38,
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
        "start": 144.38,
        "end": 148.64,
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
        "start": 148.64,
        "end": 152.9,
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
        "start": 152.9,
        "end": 157.16,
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
        "start": 157.16,
        "end": 161.43,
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
        "start": 161.43,
        "end": 164.81,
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
    "start": 164.81,
    "end": 191.27,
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
        "kind": "recap",
        "start": 164.81,
        "end": 166.41,
        "itemIndex": 5
      },
      {
        "kind": "still",
        "start": 166.41,
        "end": 169.46,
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
        "start": 169.46,
        "end": 173.22,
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
        "start": 173.22,
        "end": 176.99,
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
        "start": 176.99,
        "end": 180.75,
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
        "start": 180.75,
        "end": 184.52,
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
        "start": 184.52,
        "end": 188.28,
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
        "start": 188.28,
        "end": 191.27,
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
    "start": 191.27,
    "end": 222.21,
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
        "kind": "recap",
        "start": 191.27,
        "end": 192.87,
        "itemIndex": 6
      },
      {
        "kind": "still",
        "start": 192.87,
        "end": 196.47,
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
        "start": 196.47,
        "end": 200.9,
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
        "start": 200.9,
        "end": 205.32,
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
        "start": 205.32,
        "end": 209.74,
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
        "start": 209.74,
        "end": 214.16,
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
        "start": 214.16,
        "end": 218.59,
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
        "start": 218.59,
        "end": 222.21,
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
    "start": 222.21,
    "end": 254.27,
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
        "kind": "recap",
        "start": 222.21,
        "end": 223.81,
        "itemIndex": 7
      },
      {
        "kind": "still",
        "start": 223.81,
        "end": 227.6,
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
        "start": 227.6,
        "end": 232.18,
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
        "start": 232.18,
        "end": 236.77,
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
        "start": 236.77,
        "end": 241.35,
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
        "start": 241.35,
        "end": 245.94,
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
        "start": 245.94,
        "end": 250.52,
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
        "start": 250.52,
        "end": 254.27,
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
    "start": 254.27,
    "end": 281.27,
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
        "kind": "recap",
        "start": 254.27,
        "end": 255.87,
        "itemIndex": 8
      },
      {
        "kind": "still",
        "start": 255.87,
        "end": 258.96,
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
        "start": 258.96,
        "end": 262.81,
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
        "start": 262.81,
        "end": 266.66,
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
        "start": 266.66,
        "end": 270.5,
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
        "start": 270.5,
        "end": 274.35,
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
        "start": 274.35,
        "end": 278.2,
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
        "start": 278.2,
        "end": 281.27,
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
    "start": 281.27,
    "end": 305.61,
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
        "kind": "recap",
        "start": 281.27,
        "end": 282.87,
        "itemIndex": 9
      },
      {
        "kind": "still",
        "start": 282.87,
        "end": 285.49,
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
        "start": 285.49,
        "end": 288.92,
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
        "start": 288.92,
        "end": 292.36,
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
        "start": 292.36,
        "end": 295.8,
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
        "start": 295.8,
        "end": 299.24,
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
        "start": 299.24,
        "end": 302.67,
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
        "start": 302.67,
        "end": 305.61,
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
    "start": 305.61,
    "end": 360.67,
    "band": "The Pattern",
    "emblem": "dress",
    "color": "#111111",
    "visuals": [
      {
        "kind": "roster",
        "start": 305.61,
        "end": 344.91,
        "anchors": [
          307.37,
          309.67,
          311.87,
          314.43,
          316.73,
          318.91,
          321.53,
          322.35,
          322.75,
          323.33
        ],
        "releaseAt": 325.49
      },
      {
        "kind": "end",
        "start": 344.91,
        "end": 352.07
      },
      {
        "kind": "series",
        "start": 352.07,
        "end": 354.03
      },
      {
        "kind": "cta",
        "start": 354.03,
        "end": 360.67
      }
    ]
  }
];
export const CUTS = [
  5.41,
  9.88,
  14.37,
  18.86,
  23.34,
  27.83,
  32.32,
  37.23,
  41.39,
  45.96,
  50.54,
  55.12,
  59.7,
  64.27,
  70.21,
  73.87,
  78.89,
  83.91,
  88.93,
  93.95,
  98.97,
  104.83,
  108.54,
  113.09,
  117.64,
  122.2,
  126.75,
  131.3,
  136.77,
  140.11,
  144.38,
  148.64,
  152.9,
  157.16,
  161.43,
  166.41,
  169.46,
  173.22,
  176.99,
  180.75,
  184.52,
  188.28,
  192.87,
  196.47,
  200.9,
  205.32,
  209.74,
  214.16,
  218.59,
  223.81,
  227.6,
  232.18,
  236.77,
  241.35,
  245.94,
  250.52,
  255.87,
  258.96,
  262.81,
  266.66,
  270.5,
  274.35,
  278.2,
  282.87,
  285.49,
  288.92,
  292.36,
  295.8,
  299.24,
  302.67,
  344.91,
  352.07,
  354.03
];
export const CHAPTER_STARTS = [
  0,
  3.81,
  35.63,
  68.61,
  103.23,
  135.17,
  164.81,
  191.27,
  222.21,
  254.27,
  281.27,
  305.61
];
export const PREVIEW = [
  [
    0.8,
    3.3
  ],
  [
    7.39,
    9.89
  ],
  [
    38.81,
    41.31
  ],
  [
    70.85,
    73.35
  ],
  [
    105.99,
    108.49
  ],
  [
    137.85,
    140.35
  ],
  [
    167.69,
    170.19
  ],
  [
    194.05,
    196.55
  ],
  [
    225.01,
    227.51
  ],
  [
    257.11,
    259.61
  ],
  [
    284.05,
    286.55
  ],
  [
    345.11,
    347.61
  ]
];
export const T = { format: 'flat-icon-explainer', W, H, FPS, DUR, FRAMES, bandH: BAND_H, segments: SEGS, items: ITEMS, chapters: CHAPTERS, cuts: CUTS, chapterStarts: CHAPTER_STARTS, preview: PREVIEW, fadeIn: [0, 0], fadeOut: [0, 0], maxHold: 8.0, minHold: 2.5 };
