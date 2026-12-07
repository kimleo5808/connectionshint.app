// Auto-generated and mathematically verified 6x8 (48-cell exact-coverage) Strands Unlimited boards.
// Every board covers all 48 cells with zero overlaps, valid 8-way adjacency, crossing-free paths,
// and an edge-to-edge Spangram spanning two opposite borders.

export type StrandsCategory =
  | "Food & Drink"
  | "Nature & Space"
  | "Culture & Arts"
  | "Everyday";

export interface StrandsWordEntry {
  word: string;
  path: number[];
}

export interface StrandsPuzzle {
  id: number;
  category: StrandsCategory;
  theme: string;
  spangram: string;
  spangramPath: number[];
  words: StrandsWordEntry[];
  grid: string[]; // 8 rows of 6 uppercase letters (48 cells total)
}

export const STRANDS_CATEGORIES: StrandsCategory[] = [
  "Food & Drink",
  "Nature & Space",
  "Culture & Arts",
  "Everyday",
];

export const STRANDS_PUZZLES: StrandsPuzzle[] = [
  {
    "id": 1,
    "category": "Food & Drink",
    "theme": "Morning perk-me-up",
    "spangram": "COFFEESHOP",
    "spangramPath": [
      4,
      10,
      16,
      21,
      14,
      20,
      25,
      32,
      39,
      46
    ],
    "words": [
      {
        "word": "ESPRESSO",
        "path": [
          15,
          9,
          3,
          2,
          8,
          1,
          0,
          6
        ]
      },
      {
        "word": "MOCHA",
        "path": [
          7,
          12,
          13,
          18,
          19
        ]
      },
      {
        "word": "ROAST",
        "path": [
          45,
          44,
          38,
          43,
          42
        ]
      },
      {
        "word": "CREMA",
        "path": [
          24,
          30,
          31,
          36,
          37
        ]
      },
      {
        "word": "CAPPUCCINO",
        "path": [
          5,
          11,
          17,
          23,
          22,
          29,
          35,
          28,
          27,
          26
        ]
      },
      {
        "word": "LATTE",
        "path": [
          47,
          41,
          34,
          33,
          40
        ]
      }
    ],
    "grid": [
      "SSRPCC",
      "OMESOA",
      "OCEEFP",
      "HAEFUP",
      "CSONIC",
      "REHTTC",
      "MAAOEA",
      "TSORPL"
    ]
  },
  {
    "id": 2,
    "category": "Food & Drink",
    "theme": "A piece of cake",
    "spangram": "BAKERYCASE",
    "spangramPath": [
      30,
      24,
      18,
      12,
      13,
      7,
      14,
      21,
      22,
      29
    ],
    "words": [
      {
        "word": "TARTLETS",
        "path": [
          23,
          17,
          11,
          5,
          4,
          3,
          2,
          9
        ]
      },
      {
        "word": "BRIOCHE",
        "path": [
          16,
          10,
          15,
          8,
          1,
          0,
          6
        ]
      },
      {
        "word": "PASTRY",
        "path": [
          47,
          46,
          41,
          35,
          28,
          34
        ]
      },
      {
        "word": "ECLAIR",
        "path": [
          19,
          20,
          27,
          26,
          25,
          31
        ]
      },
      {
        "word": "MUFFIN",
        "path": [
          42,
          36,
          43,
          37,
          44,
          45
        ]
      },
      {
        "word": "SCONE",
        "path": [
          40,
          33,
          39,
          38,
          32
        ]
      }
    ],
    "grid": [
      "HCTELT",
      "EYOSRR",
      "ERCIBA",
      "KECAST",
      "AIALRE",
      "BRECYT",
      "UFNOSS",
      "MFINAP"
    ]
  },
  {
    "id": 3,
    "category": "Food & Drink",
    "theme": "Orchard harvest",
    "spangram": "FRESHFRUIT",
    "spangramPath": [
      3,
      4,
      9,
      16,
      22,
      21,
      28,
      34,
      39,
      45
    ],
    "words": [
      {
        "word": "APRICOT",
        "path": [
          44,
          43,
          42,
          36,
          30,
          37,
          38
        ]
      },
      {
        "word": "MANGO",
        "path": [
          0,
          1,
          2,
          8,
          15
        ]
      },
      {
        "word": "PLUMS",
        "path": [
          33,
          27,
          32,
          31,
          26
        ]
      },
      {
        "word": "GUAVA",
        "path": [
          6,
          7,
          12,
          18,
          24
        ]
      },
      {
        "word": "MELON",
        "path": [
          25,
          20,
          14,
          19,
          13
        ]
      },
      {
        "word": "CHERRY",
        "path": [
          5,
          10,
          11,
          17,
          23,
          29
        ]
      },
      {
        "word": "PEACH",
        "path": [
          35,
          40,
          46,
          41,
          47
        ]
      }
    ],
    "grid": [
      "MANFRC",
      "GUGEHE",
      "ANLOSR",
      "VOEFHR",
      "AMSLRY",
      "CMUPUP",
      "IOTIEC",
      "RPATAH"
    ]
  },
  {
    "id": 4,
    "category": "Food & Drink",
    "theme": "Pasta night",
    "spangram": "PASTADISH",
    "spangramPath": [
      30,
      24,
      19,
      20,
      14,
      15,
      10,
      16,
      17
    ],
    "words": [
      {
        "word": "RAVIOLI",
        "path": [
          5,
          11,
          4,
          9,
          3,
          2,
          8
        ]
      },
      {
        "word": "GNOCCHI",
        "path": [
          18,
          13,
          12,
          7,
          1,
          0,
          6
        ]
      },
      {
        "word": "RIGATONI",
        "path": [
          23,
          22,
          29,
          35,
          41,
          47,
          46,
          40
        ]
      },
      {
        "word": "LASAGNA",
        "path": [
          25,
          26,
          21,
          28,
          27,
          34,
          33
        ]
      },
      {
        "word": "PENNE",
        "path": [
          42,
          36,
          31,
          32,
          39
        ]
      },
      {
        "word": "PESTO",
        "path": [
          45,
          44,
          38,
          43,
          37
        ]
      }
    ],
    "grid": [
      "HCLOVR",
      "ICIIIA",
      "ONADSH",
      "GSTSIR",
      "ALAGAG",
      "PNNANA",
      "EOSEIT",
      "PTEPNO"
    ]
  },
  {
    "id": 5,
    "category": "Food & Drink",
    "theme": "Spice rack staples",
    "spangram": "SEASONINGS",
    "spangramPath": [
      2,
      3,
      10,
      15,
      14,
      20,
      27,
      33,
      39,
      44
    ],
    "words": [
      {
        "word": "TURMERIC",
        "path": [
          9,
          8,
          1,
          0,
          7,
          6,
          12,
          13
        ]
      },
      {
        "word": "OREGANO",
        "path": [
          42,
          43,
          36,
          30,
          37,
          38,
          32
        ]
      },
      {
        "word": "GINGER",
        "path": [
          18,
          19,
          24,
          25,
          26,
          31
        ]
      },
      {
        "word": "PAPRIKA",
        "path": [
          5,
          4,
          11,
          17,
          16,
          21,
          22
        ]
      },
      {
        "word": "CUMIN",
        "path": [
          45,
          46,
          47,
          41,
          40
        ]
      },
      {
        "word": "THYME",
        "path": [
          23,
          29,
          35,
          34,
          28
        ]
      }
    ],
    "grid": [
      "MRSEAP",
      "REUTAP",
      "ICOSIR",
      "GINKAT",
      "NGEIEH",
      "GRONMY",
      "EANGNI",
      "ORSCUM"
    ]
  },
  {
    "id": 6,
    "category": "Food & Drink",
    "theme": "Say cheese!",
    "spangram": "CHEESETRAY",
    "spangramPath": [
      12,
      13,
      18,
      19,
      25,
      20,
      21,
      22,
      28,
      29
    ],
    "words": [
      {
        "word": "PARMESAN",
        "path": [
          23,
          17,
          11,
          5,
          4,
          3,
          10,
          16
        ]
      },
      {
        "word": "GOUDA",
        "path": [
          15,
          14,
          9,
          2,
          8
        ]
      },
      {
        "word": "BRIE",
        "path": [
          0,
          1,
          7,
          6
        ]
      },
      {
        "word": "CHEDDAR",
        "path": [
          24,
          30,
          36,
          42,
          43,
          44,
          37
        ]
      },
      {
        "word": "RICOTTA",
        "path": [
          35,
          41,
          47,
          46,
          45,
          40,
          34
        ]
      },
      {
        "word": "GRUYERE",
        "path": [
          27,
          26,
          31,
          38,
          32,
          33,
          39
        ]
      }
    ],
    "grid": [
      "BRDSEM",
      "EIAUAR",
      "CHOGNA",
      "EEETRP",
      "CSRGAY",
      "HUERAR",
      "ERYETI",
      "DDATOC"
    ]
  },
  {
    "id": 7,
    "category": "Food & Drink",
    "theme": "Breakfast club",
    "spangram": "BRUNCHTIME",
    "spangramPath": [
      3,
      9,
      8,
      15,
      20,
      25,
      31,
      37,
      38,
      43
    ],
    "words": [
      {
        "word": "BACON",
        "path": [
          42,
          36,
          30,
          24,
          18
        ]
      },
      {
        "word": "SYRUP",
        "path": [
          2,
          1,
          0,
          6,
          7
        ]
      },
      {
        "word": "EGGS",
        "path": [
          14,
          19,
          13,
          12
        ]
      },
      {
        "word": "PANCAKE",
        "path": [
          44,
          45,
          46,
          47,
          41,
          35,
          40
        ]
      },
      {
        "word": "WAFFLE",
        "path": [
          4,
          5,
          10,
          11,
          17,
          16
        ]
      },
      {
        "word": "OMELET",
        "path": [
          23,
          29,
          22,
          21,
          26,
          32
        ]
      },
      {
        "word": "TOAST",
        "path": [
          39,
          34,
          33,
          28,
          27
        ]
      }
    ],
    "grid": [
      "RYSBWA",
      "UPURFF",
      "SGENEL",
      "NGCLEO",
      "OHETSM",
      "CTTAOK",
      "AIMTEA",
      "BEPANC"
    ]
  },
  {
    "id": 8,
    "category": "Food & Drink",
    "theme": "Sweet tooth",
    "spangram": "CANDYSTORE",
    "spangramPath": [
      24,
      18,
      25,
      19,
      13,
      7,
      14,
      21,
      16,
      11
    ],
    "words": [
      {
        "word": "TRUFFLE",
        "path": [
          12,
          6,
          0,
          1,
          2,
          8,
          15
        ]
      },
      {
        "word": "FUDGE",
        "path": [
          5,
          10,
          4,
          3,
          9
        ]
      },
      {
        "word": "LICORICE",
        "path": [
          20,
          26,
          31,
          30,
          36,
          42,
          43,
          37
        ]
      },
      {
        "word": "CARAMEL",
        "path": [
          17,
          23,
          22,
          29,
          35,
          28,
          27
        ]
      },
      {
        "word": "TOFFEE",
        "path": [
          47,
          41,
          46,
          40,
          34,
          33
        ]
      },
      {
        "word": "TAFFY",
        "path": [
          32,
          38,
          39,
          44,
          45
        ]
      }
    ],
    "grid": [
      "UFFGDF",
      "RSLEUE",
      "TYTERC",
      "ADLORA",
      "CNILEA",
      "OCTEEM",
      "REAFFO",
      "ICFYFT"
    ]
  },
  {
    "id": 9,
    "category": "Food & Drink",
    "theme": "Time to steep",
    "spangram": "TEAKETTLE",
    "spangramPath": [
      2,
      7,
      14,
      13,
      20,
      26,
      33,
      38,
      44
    ],
    "words": [
      {
        "word": "CHAMOMILE",
        "path": [
          0,
          1,
          6,
          12,
          19,
          18,
          24,
          25,
          32
        ]
      },
      {
        "word": "OOLONG",
        "path": [
          43,
          42,
          36,
          30,
          31,
          37
        ]
      },
      {
        "word": "JASMINE",
        "path": [
          47,
          41,
          46,
          45,
          39,
          40,
          35
        ]
      },
      {
        "word": "ROOIBOS",
        "path": [
          34,
          27,
          21,
          28,
          29,
          23,
          22
        ]
      },
      {
        "word": "MATCHA",
        "path": [
          17,
          16,
          15,
          8,
          9,
          3
        ]
      },
      {
        "word": "CHAI",
        "path": [
          4,
          10,
          5,
          11
        ]
      }
    ],
    "grid": [
      "CHTACA",
      "AECHHI",
      "MKATAM",
      "MOEOSO",
      "ILTOIB",
      "ONETRE",
      "LGLINA",
      "OOEMSJ"
    ]
  },
  {
    "id": 10,
    "category": "Nature & Space",
    "theme": "Out of this world",
    "spangram": "SOLARSYSTEM",
    "spangramPath": [
      36,
      30,
      37,
      31,
      25,
      24,
      19,
      20,
      21,
      28,
      23
    ],
    "words": [
      {
        "word": "SATURN",
        "path": [
          18,
          12,
          6,
          0,
          1,
          7
        ]
      },
      {
        "word": "ORBIT",
        "path": [
          13,
          14,
          8,
          2,
          3
        ]
      },
      {
        "word": "PLUTO",
        "path": [
          5,
          4,
          9,
          15,
          22
        ]
      },
      {
        "word": "MARS",
        "path": [
          16,
          10,
          11,
          17
        ]
      },
      {
        "word": "NEPTUNE",
        "path": [
          42,
          43,
          44,
          45,
          38,
          32,
          26
        ]
      },
      {
        "word": "VENUS",
        "path": [
          29,
          35,
          41,
          47,
          46
        ]
      },
      {
        "word": "COMET",
        "path": [
          27,
          33,
          34,
          40,
          39
        ]
      }
    ],
    "grid": [
      "URITLP",
      "TNBUAR",
      "AORTMS",
      "SYSTOM",
      "SRECEV",
      "OANOME",
      "SLUTEN",
      "NEPTSU"
    ]
  },
  {
    "id": 11,
    "category": "Nature & Space",
    "theme": "Under the sea",
    "spangram": "OCEANLIFE",
    "spangramPath": [
      3,
      9,
      8,
      15,
      20,
      27,
      33,
      40,
      45
    ],
    "words": [
      {
        "word": "OCTOPUS",
        "path": [
          2,
          1,
          0,
          6,
          7,
          14,
          13
        ]
      },
      {
        "word": "DOLPHIN",
        "path": [
          12,
          18,
          19,
          24,
          30,
          25,
          26
        ]
      },
      {
        "word": "SHARK",
        "path": [
          39,
          44,
          38,
          32,
          31
        ]
      },
      {
        "word": "KELP",
        "path": [
          36,
          42,
          43,
          37
        ]
      },
      {
        "word": "TURTLE",
        "path": [
          46,
          47,
          41,
          34,
          35,
          29
        ]
      },
      {
        "word": "WHALE",
        "path": [
          21,
          28,
          23,
          22,
          17
        ]
      },
      {
        "word": "CORAL",
        "path": [
          16,
          10,
          4,
          5,
          11
        ]
      }
    ],
    "grid": [
      "TCOORA",
      "OPECOL",
      "DSUACE",
      "OLNWLA",
      "PINLHE",
      "HKRITL",
      "KPASFR",
      "ELHETU"
    ]
  },
  {
    "id": 12,
    "category": "Nature & Space",
    "theme": "Forecast calls for...",
    "spangram": "WEATHERMAP",
    "spangramPath": [
      30,
      31,
      37,
      38,
      32,
      27,
      22,
      28,
      34,
      41
    ],
    "words": [
      {
        "word": "LIGHTNING",
        "path": [
          35,
          29,
          23,
          17,
          11,
          5,
          4,
          10,
          16
        ]
      },
      {
        "word": "DRIZZLE",
        "path": [
          0,
          6,
          1,
          2,
          3,
          9,
          8
        ]
      },
      {
        "word": "CYCLONE",
        "path": [
          15,
          21,
          26,
          25,
          24,
          18,
          12
        ]
      },
      {
        "word": "STORM",
        "path": [
          7,
          14,
          20,
          19,
          13
        ]
      },
      {
        "word": "BREEZE",
        "path": [
          33,
          40,
          47,
          46,
          45,
          39
        ]
      },
      {
        "word": "HAIL",
        "path": [
          44,
          43,
          42,
          36
        ]
      }
    ],
    "grid": [
      "DIZZIN",
      "RSELNT",
      "EMTCGH",
      "NROYRG",
      "OLCEMI",
      "WEHBAL",
      "LATERP",
      "IAHZEE"
    ]
  },
  {
    "id": 13,
    "category": "Nature & Space",
    "theme": "In full bloom",
    "spangram": "FLOWERBED",
    "spangramPath": [
      2,
      9,
      14,
      13,
      19,
      25,
      31,
      37,
      44
    ],
    "words": [
      {
        "word": "JASMINE",
        "path": [
          8,
          1,
          0,
          6,
          7,
          12,
          18
        ]
      },
      {
        "word": "TULIP",
        "path": [
          24,
          30,
          36,
          42,
          43
        ]
      },
      {
        "word": "ORCHID",
        "path": [
          3,
          4,
          5,
          11,
          10,
          17
        ]
      },
      {
        "word": "DAHLIA",
        "path": [
          47,
          46,
          45,
          38,
          32,
          39
        ]
      },
      {
        "word": "DAISY",
        "path": [
          41,
          40,
          35,
          34,
          29
        ]
      },
      {
        "word": "PEONY",
        "path": [
          23,
          16,
          15,
          22,
          28
        ]
      },
      {
        "word": "LILAC",
        "path": [
          33,
          27,
          26,
          20,
          21
        ]
      }
    ],
    "grid": [
      "SAFORC",
      "MIJLIH",
      "NWOOED",
      "EEACNP",
      "TRLIYY",
      "UBILSI",
      "LELAAD",
      "IPDHAD"
    ]
  },
  {
    "id": 14,
    "category": "Nature & Space",
    "theme": "Take a hike",
    "spangram": "NATIONALPARK",
    "spangramPath": [
      6,
      12,
      7,
      13,
      18,
      24,
      30,
      37,
      38,
      33,
      28,
      35
    ],
    "words": [
      {
        "word": "GLACIER",
        "path": [
          0,
          1,
          2,
          3,
          8,
          14,
          19
        ]
      },
      {
        "word": "CANYON",
        "path": [
          29,
          23,
          17,
          22,
          27,
          32
        ]
      },
      {
        "word": "MEADOW",
        "path": [
          31,
          25,
          26,
          20,
          21,
          15
        ]
      },
      {
        "word": "STREAM",
        "path": [
          16,
          9,
          4,
          5,
          11,
          10
        ]
      },
      {
        "word": "SUMMIT",
        "path": [
          42,
          36,
          43,
          44,
          45,
          39
        ]
      },
      {
        "word": "TRAIL",
        "path": [
          34,
          41,
          47,
          46,
          40
        ]
      }
    ],
    "grid": [
      "GLACRE",
      "NTITMA",
      "AIEWSN",
      "ORDOYA",
      "NEAORC",
      "AMNATK",
      "ULPTLR",
      "SMMIIA"
    ]
  },
  {
    "id": 15,
    "category": "Nature & Space",
    "theme": "Winged wonders",
    "spangram": "BIRDWATCH",
    "spangramPath": [
      4,
      9,
      15,
      16,
      21,
      27,
      34,
      39,
      44
    ],
    "words": [
      {
        "word": "FALCON",
        "path": [
          3,
          2,
          1,
          0,
          6,
          12
        ]
      },
      {
        "word": "ROBIN",
        "path": [
          7,
          8,
          14,
          13,
          18
        ]
      },
      {
        "word": "HERON",
        "path": [
          42,
          43,
          36,
          37,
          38
        ]
      },
      {
        "word": "EAGLE",
        "path": [
          33,
          32,
          31,
          30,
          24
        ]
      },
      {
        "word": "WREN",
        "path": [
          20,
          26,
          25,
          19
        ]
      },
      {
        "word": "SPARROW",
        "path": [
          45,
          46,
          47,
          41,
          40,
          35,
          28
        ]
      },
      {
        "word": "PELICAN",
        "path": [
          5,
          11,
          10,
          17,
          22,
          23,
          29
        ]
      }
    ],
    "grid": [
      "CLAFBP",
      "OROILE",
      "NIBRDI",
      "NNWWCA",
      "EERAWN",
      "LGAETO",
      "RONCRR",
      "HEHSPA"
    ]
  },
  {
    "id": 16,
    "category": "Nature & Space",
    "theme": "Precious stones",
    "spangram": "GEMSTONES",
    "spangramPath": [
      12,
      6,
      13,
      14,
      19,
      26,
      27,
      22,
      29
    ],
    "words": [
      {
        "word": "EMERALD",
        "path": [
          23,
          17,
          11,
          5,
          4,
          10,
          16
        ]
      },
      {
        "word": "TOPAZ",
        "path": [
          20,
          21,
          15,
          9,
          3
        ]
      },
      {
        "word": "PEARL",
        "path": [
          0,
          1,
          7,
          2,
          8
        ]
      },
      {
        "word": "SAPPHIRE",
        "path": [
          18,
          24,
          25,
          30,
          31,
          36,
          42,
          43
        ]
      },
      {
        "word": "AMETHYST",
        "path": [
          37,
          32,
          38,
          44,
          45,
          46,
          47,
          41
        ]
      },
      {
        "word": "GARNET",
        "path": [
          28,
          35,
          40,
          34,
          39,
          33
        ]
      }
    ],
    "grid": [
      "PERZAR",
      "EALALE",
      "GMSPDM",
      "STTOEE",
      "APONGS",
      "PHMTNA",
      "IAEERT",
      "RETHYS"
    ]
  },
  {
    "id": 17,
    "category": "Nature & Space",
    "theme": "Woodland walk",
    "spangram": "FORESTTREES",
    "spangramPath": [
      2,
      1,
      7,
      8,
      14,
      13,
      20,
      27,
      33,
      39,
      46
    ],
    "words": [
      {
        "word": "REDWOOD",
        "path": [
          0,
          6,
          12,
          18,
          19,
          24,
          25
        ]
      },
      {
        "word": "WILLOW",
        "path": [
          45,
          44,
          38,
          43,
          42,
          36
        ]
      },
      {
        "word": "MAPLE",
        "path": [
          30,
          37,
          32,
          31,
          26
        ]
      },
      {
        "word": "CEDAR",
        "path": [
          47,
          40,
          41,
          34,
          35
        ]
      },
      {
        "word": "BIRCH",
        "path": [
          3,
          4,
          5,
          11,
          17
        ]
      },
      {
        "word": "ASPEN",
        "path": [
          9,
          10,
          15,
          21,
          16
        ]
      },
      {
        "word": "PINE",
        "path": [
          23,
          22,
          28,
          29
        ]
      }
    ],
    "grid": [
      "ROFBIR",
      "EREASC",
      "DTSPNH",
      "WOTEIP",
      "ODERNE",
      "MLPEAR",
      "WALEED",
      "OLIWSC"
    ]
  },
  {
    "id": 18,
    "category": "Nature & Space",
    "theme": "Night sky watchers",
    "spangram": "STARGAZING",
    "spangramPath": [
      24,
      31,
      26,
      25,
      19,
      20,
      21,
      27,
      28,
      29
    ],
    "words": [
      {
        "word": "ASTEROID",
        "path": [
          18,
          12,
          13,
          6,
          0,
          1,
          7,
          14
        ]
      },
      {
        "word": "ECLIPSE",
        "path": [
          5,
          11,
          4,
          3,
          2,
          8,
          9
        ]
      },
      {
        "word": "NEBULA",
        "path": [
          15,
          10,
          16,
          17,
          22,
          23
        ]
      },
      {
        "word": "METEOR",
        "path": [
          30,
          36,
          42,
          43,
          37,
          44
        ]
      },
      {
        "word": "QUASAR",
        "path": [
          47,
          46,
          41,
          35,
          34,
          40
        ]
      },
      {
        "word": "COMET",
        "path": [
          45,
          39,
          33,
          32,
          38
        ]
      }
    ],
    "grid": [
      "ROPILE",
      "EISEEC",
      "STDNBU",
      "AGAZLA",
      "SRAING",
      "MTEMAS",
      "EOTORA",
      "TERCUQ"
    ]
  },
  {
    "id": 19,
    "category": "Culture & Arts",
    "theme": "Strike up the band",
    "spangram": "ORCHESTRA",
    "spangramPath": [
      3,
      10,
      15,
      21,
      27,
      34,
      40,
      39,
      44
    ],
    "words": [
      {
        "word": "TRUMPET",
        "path": [
          42,
          43,
          36,
          30,
          37,
          38,
          33
        ]
      },
      {
        "word": "TIMPANI",
        "path": [
          0,
          6,
          1,
          2,
          9,
          8,
          7
        ]
      },
      {
        "word": "CORNET",
        "path": [
          32,
          31,
          24,
          25,
          26,
          20
        ]
      },
      {
        "word": "CELLO",
        "path": [
          14,
          19,
          13,
          12,
          18
        ]
      },
      {
        "word": "CLARINET",
        "path": [
          45,
          46,
          47,
          41,
          35,
          28,
          29,
          22
        ]
      },
      {
        "word": "VIOLIN",
        "path": [
          4,
          5,
          11,
          17,
          23,
          16
        ]
      }
    ],
    "grid": [
      "TMPOVI",
      "IINARO",
      "LLCCNL",
      "OETHTI",
      "RNEENE",
      "MOCTSI",
      "UPERTR",
      "TRACLA"
    ]
  },
  {
    "id": 20,
    "category": "Culture & Arts",
    "theme": "Lights, camera, action!",
    "spangram": "MOVIENIGHT",
    "spangramPath": [
      12,
      6,
      13,
      18,
      24,
      31,
      32,
      39,
      34,
      29
    ],
    "words": [
      {
        "word": "THRILLER",
        "path": [
          0,
          1,
          7,
          2,
          3,
          8,
          9,
          4
        ]
      },
      {
        "word": "SEQUEL",
        "path": [
          5,
          11,
          10,
          17,
          23,
          16
        ]
      },
      {
        "word": "COMEDY",
        "path": [
          25,
          19,
          14,
          15,
          22,
          28
        ]
      },
      {
        "word": "CAMEO",
        "path": [
          33,
          27,
          21,
          20,
          26
        ]
      },
      {
        "word": "TRAILER",
        "path": [
          30,
          36,
          42,
          37,
          43,
          38,
          44
        ]
      },
      {
        "word": "SCRIPT",
        "path": [
          45,
          46,
          47,
          40,
          41,
          35
        ]
      }
    ],
    "grid": [
      "THILRS",
      "ORLEQE",
      "MVMELU",
      "IOEMDE",
      "ECOAYT",
      "TNICHT",
      "RIEGIP",
      "ALRSCR"
    ]
  },
  {
    "id": 21,
    "category": "Culture & Arts",
    "theme": "At the museum",
    "spangram": "ARTGALLERY",
    "spangramPath": [
      4,
      3,
      2,
      7,
      14,
      20,
      27,
      33,
      39,
      46
    ],
    "words": [
      {
        "word": "PORTRAIT",
        "path": [
          45,
          44,
          43,
          42,
          36,
          30,
          37,
          38
        ]
      },
      {
        "word": "SCULPT",
        "path": [
          1,
          0,
          6,
          12,
          13,
          18
        ]
      },
      {
        "word": "MOSAIC",
        "path": [
          32,
          31,
          24,
          25,
          19,
          26
        ]
      },
      {
        "word": "CANVAS",
        "path": [
          47,
          41,
          40,
          35,
          34,
          29
        ]
      },
      {
        "word": "FRESCO",
        "path": [
          8,
          9,
          15,
          21,
          28,
          22
        ]
      },
      {
        "word": "PASTEL",
        "path": [
          5,
          10,
          11,
          17,
          23,
          16
        ]
      }
    ],
    "grid": [
      "CSTRAP",
      "UGFRAS",
      "LPAELT",
      "TILSOE",
      "SACLCS",
      "AOMEAV",
      "RITRNA",
      "TROPYC"
    ]
  },
  {
    "id": 22,
    "category": "Culture & Arts",
    "theme": "Page turners",
    "spangram": "BOOKSHELF",
    "spangramPath": [
      24,
      25,
      31,
      37,
      32,
      27,
      28,
      22,
      17
    ],
    "words": [
      {
        "word": "EPILOGUE",
        "path": [
          0,
          6,
          1,
          2,
          7,
          12,
          18,
          13
        ]
      },
      {
        "word": "FANTASY",
        "path": [
          5,
          11,
          4,
          3,
          8,
          9,
          10
        ]
      },
      {
        "word": "CHAPTER",
        "path": [
          16,
          15,
          21,
          26,
          20,
          14,
          19
        ]
      },
      {
        "word": "MYSTERY",
        "path": [
          23,
          29,
          35,
          41,
          47,
          46,
          40
        ]
      },
      {
        "word": "MEMOIR",
        "path": [
          30,
          36,
          42,
          43,
          44,
          45
        ]
      },
      {
        "word": "POEM",
        "path": [
          38,
          39,
          34,
          33
        ]
      }
    ],
    "grid": [
      "EILTNF",
      "POASYA",
      "GEEHCF",
      "URTALM",
      "BOPHEY",
      "MOSMES",
      "EKPOYT",
      "MOIRRE"
    ]
  },
  {
    "id": 23,
    "category": "Culture & Arts",
    "theme": "On the stage",
    "spangram": "BROADWAY",
    "spangramPath": [
      2,
      7,
      13,
      20,
      25,
      32,
      38,
      43
    ],
    "words": [
      {
        "word": "ENCORE",
        "path": [
          0,
          1,
          6,
          12,
          18,
          19
        ]
      },
      {
        "word": "CHORUS",
        "path": [
          42,
          36,
          37,
          31,
          24,
          30
        ]
      },
      {
        "word": "CURTAIN",
        "path": [
          44,
          45,
          46,
          47,
          41,
          40,
          39
        ]
      },
      {
        "word": "MATINEE",
        "path": [
          35,
          34,
          33,
          26,
          27,
          28,
          29
        ]
      },
      {
        "word": "SOLOIST",
        "path": [
          23,
          17,
          22,
          21,
          14,
          8,
          3
        ]
      },
      {
        "word": "OVATION",
        "path": [
          5,
          11,
          4,
          10,
          16,
          9,
          15
        ]
      }
    ],
    "grid": [
      "ENBTAO",
      "CRSOTV",
      "OOINIO",
      "REAOLS",
      "UDINEE",
      "SRWTAM",
      "HOANIA",
      "CYCURT"
    ]
  },
  {
    "id": 24,
    "category": "Culture & Arts",
    "theme": "Ancient legends",
    "spangram": "MYTHOLOGY",
    "spangramPath": [
      30,
      25,
      32,
      27,
      33,
      40,
      34,
      28,
      23
    ],
    "words": [
      {
        "word": "APOLLO",
        "path": [
          24,
          18,
          12,
          19,
          26,
          20
        ]
      },
      {
        "word": "ATHENA",
        "path": [
          5,
          4,
          11,
          17,
          22,
          21
        ]
      },
      {
        "word": "TITAN",
        "path": [
          16,
          10,
          3,
          2,
          9
        ]
      },
      {
        "word": "HERA",
        "path": [
          15,
          14,
          13,
          8
        ]
      },
      {
        "word": "ZEUS",
        "path": [
          6,
          0,
          1,
          7
        ]
      },
      {
        "word": "PHOENIX",
        "path": [
          29,
          35,
          41,
          47,
          46,
          45,
          39
        ]
      },
      {
        "word": "PEGASUS",
        "path": [
          42,
          36,
          31,
          37,
          38,
          43,
          44
        ]
      }
    ],
    "grid": [
      "EUATTA",
      "ZSANIH",
      "OREHTE",
      "PLOANY",
      "AYLHGP",
      "MGTOOH",
      "EASXLO",
      "PUSINE"
    ]
  },
  {
    "id": 25,
    "category": "Culture & Arts",
    "theme": "Dance floor moves",
    "spangram": "BALLROOM",
    "spangramPath": [
      2,
      8,
      15,
      21,
      26,
      31,
      38,
      45
    ],
    "words": [
      {
        "word": "WALTZ",
        "path": [
          44,
          43,
          42,
          36,
          37
        ]
      },
      {
        "word": "MAMBO",
        "path": [
          30,
          24,
          25,
          20,
          14
        ]
      },
      {
        "word": "HULA",
        "path": [
          1,
          0,
          7,
          6
        ]
      },
      {
        "word": "JIVE",
        "path": [
          19,
          18,
          13,
          12
        ]
      },
      {
        "word": "FOXTROT",
        "path": [
          47,
          46,
          41,
          40,
          35,
          29,
          34
        ]
      },
      {
        "word": "TANGO",
        "path": [
          39,
          32,
          33,
          27,
          28
        ]
      },
      {
        "word": "SALSA",
        "path": [
          23,
          22,
          17,
          16,
          9
        ]
      },
      {
        "word": "RUMBA",
        "path": [
          3,
          4,
          5,
          11,
          10
        ]
      }
    ],
    "grid": [
      "UHBRUM",
      "ALAAAB",
      "EVOLSL",
      "IJBLAS",
      "AMRGOO",
      "MOANTR",
      "TZOTTX",
      "LAWMOF"
    ]
  },
  {
    "id": 26,
    "category": "Culture & Arts",
    "theme": "World capitals",
    "spangram": "ATLASMAP",
    "spangramPath": [
      18,
      12,
      19,
      13,
      8,
      15,
      10,
      17
    ],
    "words": [
      {
        "word": "TOKYO",
        "path": [
          11,
          5,
          4,
          9,
          3
        ]
      },
      {
        "word": "CAIRO",
        "path": [
          2,
          1,
          7,
          0,
          6
        ]
      },
      {
        "word": "LISBON",
        "path": [
          14,
          20,
          25,
          24,
          30,
          36
        ]
      },
      {
        "word": "OTTAWA",
        "path": [
          42,
          43,
          44,
          37,
          31,
          38
        ]
      },
      {
        "word": "ATHENS",
        "path": [
          45,
          46,
          47,
          41,
          35,
          40
        ]
      },
      {
        "word": "VIENNA",
        "path": [
          39,
          32,
          26,
          33,
          34,
          27
        ]
      },
      {
        "word": "DUBLIN",
        "path": [
          21,
          16,
          23,
          22,
          28,
          29
        ]
      }
    ],
    "grid": [
      "RACOKO",
      "OISYAT",
      "TALMUP",
      "ALIDLB",
      "BSEAIN",
      "OWINNN",
      "NAAVSE",
      "OTTATH"
    ]
  },
  {
    "id": 27,
    "category": "Culture & Arts",
    "theme": "Game night favorites",
    "spangram": "BOARDGAMES",
    "spangramPath": [
      2,
      9,
      8,
      14,
      15,
      20,
      27,
      32,
      39,
      46
    ],
    "words": [
      {
        "word": "CHECKERS",
        "path": [
          45,
          44,
          38,
          43,
          42,
          36,
          37,
          30
        ]
      },
      {
        "word": "DOMINO",
        "path": [
          1,
          0,
          6,
          7,
          12,
          13
        ]
      },
      {
        "word": "TRIVIA",
        "path": [
          26,
          31,
          25,
          19,
          18,
          24
        ]
      },
      {
        "word": "SCRABBLE",
        "path": [
          3,
          4,
          5,
          10,
          11,
          17,
          16,
          21
        ]
      },
      {
        "word": "CHESS",
        "path": [
          47,
          41,
          40,
          33,
          34
        ]
      },
      {
        "word": "DARTS",
        "path": [
          35,
          28,
          22,
          29,
          23
        ]
      }
    ],
    "grid": [
      "ODBSCR",
      "MIAOAB",
      "NORDLB",
      "IVGERS",
      "AITAAT",
      "SRMSSD",
      "EREEEH",
      "KCHCSC"
    ]
  },
  {
    "id": 28,
    "category": "Everyday",
    "theme": "Pack your bags",
    "spangram": "ROADTRIP",
    "spangramPath": [
      30,
      37,
      32,
      39,
      34,
      33,
      28,
      29
    ],
    "words": [
      {
        "word": "PASSPORT",
        "path": [
          23,
          17,
          22,
          27,
          21,
          16,
          11,
          5
        ]
      },
      {
        "word": "SOUVENIR",
        "path": [
          0,
          1,
          6,
          12,
          18,
          24,
          31,
          26
        ]
      },
      {
        "word": "LUGGAGE",
        "path": [
          25,
          19,
          20,
          13,
          7,
          14,
          15
        ]
      },
      {
        "word": "TICKET",
        "path": [
          4,
          10,
          9,
          3,
          8,
          2
        ]
      },
      {
        "word": "HOSTEL",
        "path": [
          42,
          36,
          43,
          38,
          44,
          45
        ]
      },
      {
        "word": "MOTEL",
        "path": [
          35,
          40,
          41,
          46,
          47
        ]
      }
    ],
    "grid": [
      "SOTKTT",
      "UAECIR",
      "VGGEOA",
      "EUGPSP",
      "NLRSIP",
      "RIARTM",
      "OOTDOT",
      "HSELEL"
    ]
  },
  {
    "id": 29,
    "category": "Everyday",
    "theme": "In the workshop",
    "spangram": "TOOLBOX",
    "spangramPath": [
      6,
      12,
      7,
      8,
      15,
      22,
      23
    ],
    "words": [
      {
        "word": "HAMMER",
        "path": [
          0,
          1,
          2,
          3,
          9,
          4
        ]
      },
      {
        "word": "LEVEL",
        "path": [
          5,
          10,
          11,
          17,
          16
        ]
      },
      {
        "word": "RATCHET",
        "path": [
          47,
          41,
          46,
          45,
          40,
          35,
          29
        ]
      },
      {
        "word": "WRENCH",
        "path": [
          42,
          43,
          36,
          30,
          37,
          44
        ]
      },
      {
        "word": "CHISEL",
        "path": [
          24,
          18,
          13,
          14,
          19,
          25
        ]
      },
      {
        "word": "PLIERS",
        "path": [
          31,
          38,
          39,
          34,
          28,
          33
        ]
      },
      {
        "word": "CLAMP",
        "path": [
          32,
          27,
          21,
          26,
          20
        ]
      }
    ],
    "grid": [
      "HAMMRL",
      "TOLEEV",
      "OISBLE",
      "HEPAOX",
      "CLMLRT",
      "NPCSEE",
      "ECLIHA",
      "WRHCTR"
    ]
  },
  {
    "id": 30,
    "category": "Everyday",
    "theme": "Home sweet home",
    "spangram": "FURNITURE",
    "spangramPath": [
      12,
      19,
      26,
      33,
      27,
      28,
      21,
      16,
      11
    ],
    "words": [
      {
        "word": "ARMCHAIR",
        "path": [
          5,
          4,
          10,
          3,
          2,
          9,
          15,
          20
        ]
      },
      {
        "word": "OTTOMAN",
        "path": [
          14,
          13,
          8,
          7,
          1,
          6,
          0
        ]
      },
      {
        "word": "BOOKCASE",
        "path": [
          18,
          24,
          25,
          30,
          36,
          42,
          43,
          37
        ]
      },
      {
        "word": "DRESSER",
        "path": [
          17,
          22,
          23,
          29,
          35,
          34,
          41
        ]
      },
      {
        "word": "STOOL",
        "path": [
          47,
          46,
          40,
          45,
          44
        ]
      },
      {
        "word": "SOFA",
        "path": [
          39,
          32,
          38,
          31
        ]
      }
    ],
    "grid": [
      "NMHCRA",
      "AOTAME",
      "FTOIRD",
      "BURURE",
      "OORITS",
      "KAONES",
      "CEFSOR",
      "ASLOTS"
    ]
  },
  {
    "id": 31,
    "category": "Everyday",
    "theme": "Wardrobe essentials",
    "spangram": "CLOSETFIT",
    "spangramPath": [
      2,
      7,
      8,
      13,
      19,
      25,
      32,
      37,
      44
    ],
    "words": [
      {
        "word": "JACKET",
        "path": [
          42,
          43,
          36,
          30,
          31,
          24
        ]
      },
      {
        "word": "SCARF",
        "path": [
          18,
          12,
          6,
          0,
          1
        ]
      },
      {
        "word": "CARDIGAN",
        "path": [
          3,
          4,
          5,
          11,
          10,
          17,
          23,
          29
        ]
      },
      {
        "word": "SWEATER",
        "path": [
          38,
          45,
          39,
          46,
          47,
          41,
          35
        ]
      },
      {
        "word": "LOAFERS",
        "path": [
          40,
          34,
          33,
          28,
          27,
          26,
          20
        ]
      },
      {
        "word": "BLAZER",
        "path": [
          9,
          14,
          21,
          15,
          16,
          22
        ]
      }
    ],
    "grid": [
      "RFCCAR",
      "ALOBID",
      "CSLZEG",
      "SESARA",
      "TTREFN",
      "KEFAOR",
      "CISELE",
      "JATWAT"
    ]
  },
  {
    "id": 32,
    "category": "Everyday",
    "theme": "Desk setup",
    "spangram": "WORKSPACE",
    "spangramPath": [
      30,
      37,
      32,
      26,
      21,
      15,
      9,
      10,
      17
    ],
    "words": [
      {
        "word": "KEYBOARD",
        "path": [
          11,
          5,
          4,
          3,
          2,
          1,
          0,
          6
        ]
      },
      {
        "word": "MONITOR",
        "path": [
          31,
          24,
          25,
          18,
          12,
          19,
          20
        ]
      },
      {
        "word": "LAMP",
        "path": [
          7,
          8,
          14,
          13
        ]
      },
      {
        "word": "NOTEBOOK",
        "path": [
          42,
          36,
          43,
          44,
          38,
          45,
          39,
          46
        ]
      },
      {
        "word": "STAPLER",
        "path": [
          47,
          41,
          40,
          33,
          27,
          34,
          35
        ]
      },
      {
        "word": "MOUSE",
        "path": [
          16,
          22,
          28,
          29,
          23
        ]
      }
    ],
    "grid": [
      "RAOBYE",
      "DLAACK",
      "TPMPME",
      "IORSOE",
      "ONKLUS",
      "WMRPER",
      "OOBOAT",
      "NTEOKS"
    ]
  },
  {
    "id": 33,
    "category": "Everyday",
    "theme": "Kitchen drawers",
    "spangram": "COOKWARE",
    "spangramPath": [
      1,
      7,
      14,
      20,
      26,
      31,
      37,
      43
    ],
    "words": [
      {
        "word": "GRATER",
        "path": [
          0,
          6,
          12,
          13,
          19,
          18
        ]
      },
      {
        "word": "WHISK",
        "path": [
          42,
          36,
          30,
          24,
          25
        ]
      },
      {
        "word": "SKILLET",
        "path": [
          5,
          11,
          4,
          3,
          2,
          8,
          9
        ]
      },
      {
        "word": "SPATULA",
        "path": [
          10,
          15,
          21,
          16,
          17,
          23,
          22
        ]
      },
      {
        "word": "LADLE",
        "path": [
          44,
          45,
          38,
          32,
          27
        ]
      },
      {
        "word": "TONGS",
        "path": [
          47,
          46,
          41,
          40,
          39
        ]
      },
      {
        "word": "TIMER",
        "path": [
          33,
          28,
          34,
          29,
          35
        ]
      }
    ],
    "grid": [
      "GCLLIS",
      "ROETSK",
      "ATOPTU",
      "REKAAL",
      "SKWEIE",
      "IALTMR",
      "HRDSGN",
      "WELAOT"
    ]
  },
  {
    "id": 34,
    "category": "Everyday",
    "theme": "Play ball!",
    "spangram": "SPORTSDAY",
    "spangramPath": [
      24,
      30,
      31,
      32,
      33,
      26,
      21,
      22,
      17
    ],
    "words": [
      {
        "word": "CRICKET",
        "path": [
          5,
          11,
          16,
          10,
          4,
          3,
          9
        ]
      },
      {
        "word": "ARCHERY",
        "path": [
          2,
          1,
          0,
          6,
          7,
          12,
          18
        ]
      },
      {
        "word": "FENCING",
        "path": [
          25,
          19,
          13,
          8,
          14,
          15,
          20
        ]
      },
      {
        "word": "TENNIS",
        "path": [
          27,
          28,
          23,
          29,
          35,
          34
        ]
      },
      {
        "word": "SOCCER",
        "path": [
          41,
          47,
          46,
          40,
          39,
          45
        ]
      },
      {
        "word": "HOCKEY",
        "path": [
          42,
          36,
          37,
          38,
          44,
          43
        ]
      }
    ],
    "grid": [
      "CRAEKC",
      "HECTCR",
      "RNINIY",
      "YEGDAN",
      "SFSTEN",
      "PORTSI",
      "OCKECS",
      "HYERCO"
    ]
  },
  {
    "id": 35,
    "category": "Everyday",
    "theme": "Back to school",
    "spangram": "CLASSROOM",
    "spangramPath": [
      3,
      8,
      14,
      15,
      20,
      27,
      33,
      38,
      45
    ],
    "words": [
      {
        "word": "TEACHER",
        "path": [
          2,
          1,
          0,
          6,
          7,
          12,
          13
        ]
      },
      {
        "word": "COMPASS",
        "path": [
          44,
          43,
          42,
          36,
          37,
          30,
          24
        ]
      },
      {
        "word": "LOCKER",
        "path": [
          18,
          19,
          26,
          25,
          31,
          32
        ]
      },
      {
        "word": "TEXTBOOK",
        "path": [
          5,
          4,
          9,
          10,
          11,
          17,
          16,
          21
        ]
      },
      {
        "word": "DIPLOMA",
        "path": [
          47,
          46,
          39,
          40,
          41,
          35,
          34
        ]
      },
      {
        "word": "DESK",
        "path": [
          23,
          29,
          22,
          28
        ]
      }
    ],
    "grid": [
      "AETCET",
      "CHLXTB",
      "ERASOO",
      "LOSKSD",
      "SKCRKE",
      "SEROAM",
      "PAOPLO",
      "MOCMID"
    ]
  },
  {
    "id": 36,
    "category": "Everyday",
    "theme": "Weekend getaway",
    "spangram": "CAMPINGTRIP",
    "spangramPath": [
      36,
      31,
      25,
      30,
      24,
      19,
      26,
      27,
      21,
      16,
      23
    ],
    "words": [
      {
        "word": "HAMMOCK",
        "path": [
          17,
          11,
          5,
          4,
          10,
          3,
          2
        ]
      },
      {
        "word": "CANTEEN",
        "path": [
          18,
          12,
          6,
          0,
          1,
          7,
          13
        ]
      },
      {
        "word": "HIKER",
        "path": [
          20,
          14,
          8,
          9,
          15
        ]
      },
      {
        "word": "LANTERN",
        "path": [
          42,
          43,
          37,
          32,
          38,
          44,
          45
        ]
      },
      {
        "word": "BONFIRE",
        "path": [
          22,
          29,
          28,
          33,
          39,
          34,
          35
        ]
      },
      {
        "word": "TENT",
        "path": [
          47,
          46,
          40,
          41
        ]
      }
    ],
    "grid": [
      "TEKCMM",
      "NEKEOA",
      "ANIRIH",
      "CNHRBP",
      "IMGTNO",
      "PATFRE",
      "CNEINT",
      "LARNET"
    ]
  }
];
