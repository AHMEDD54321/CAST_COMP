/* Generated from the Python engine (engine/library.py, engine/suggest.py) — do not edit by hand. */
const CAST_DATA = {
 "library": {
  "elements": {
   "Ag": "Silver",
   "Al": "Aluminium",
   "As": "Arsenic",
   "Au": "Gold",
   "B": "Boron",
   "Ba": "Barium",
   "Be": "Beryllium",
   "Bi": "Bismuth",
   "C": "Carbon",
   "Ca": "Calcium",
   "Cd": "Cadmium",
   "Ce": "Cerium",
   "Co": "Cobalt",
   "Cr": "Chromium",
   "Cu": "Copper",
   "Er": "Erbium",
   "Fe": "Iron",
   "Ga": "Gallium",
   "Gd": "Gadolinium",
   "Ge": "Germanium",
   "Hf": "Hafnium",
   "In": "Indium",
   "La": "Lanthanum",
   "Li": "Lithium",
   "Mg": "Magnesium",
   "Mn": "Manganese",
   "Mo": "Molybdenum",
   "N": "Nitrogen",
   "Na": "Sodium",
   "Nb": "Niobium",
   "Nd": "Neodymium",
   "Ni": "Nickel",
   "P": "Phosphorus",
   "Pb": "Lead",
   "Pd": "Palladium",
   "Pr": "Praseodymium",
   "Pt": "Platinum",
   "S": "Sulfur",
   "Sb": "Antimony",
   "Sc": "Scandium",
   "Se": "Selenium",
   "Si": "Silicon",
   "Sn": "Tin",
   "Sr": "Strontium",
   "Ta": "Tantalum",
   "Te": "Tellurium",
   "Ti": "Titanium",
   "V": "Vanadium",
   "W": "Tungsten",
   "Y": "Yttrium",
   "Zn": "Zinc",
   "Zr": "Zirconium"
  },
  "base_metals": [
   {
    "element": "Al",
    "name": "Aluminium",
    "purities": [
     99.99,
     99.9,
     99.85,
     99.7,
     99.5
    ],
    "default": 99.7
   },
   {
    "element": "Cu",
    "name": "Copper",
    "purities": [
     99.99,
     99.95,
     99.9
    ],
    "default": 99.9
   },
   {
    "element": "Mg",
    "name": "Magnesium",
    "purities": [
     99.95,
     99.9,
     99.8
    ],
    "default": 99.9
   },
   {
    "element": "Zn",
    "name": "Zinc",
    "purities": [
     99.995,
     99.99,
     99.95
    ],
    "default": 99.995
   },
   {
    "element": "Ni",
    "name": "Nickel",
    "purities": [
     99.98,
     99.9,
     99.5
    ],
    "default": 99.9
   },
   {
    "element": "Sn",
    "name": "Tin",
    "purities": [
     99.99,
     99.9,
     99.85
    ],
    "default": 99.9
   },
   {
    "element": "Pb",
    "name": "Lead",
    "purities": [
     99.99,
     99.97,
     99.9
    ],
    "default": 99.97
   }
  ],
  "additions": [
   {
    "id": "al-50cu",
    "name": "Al-50Cu",
    "balance": "Al",
    "composition": {
     "Cu": 50
    },
    "note": "Copper addition; dissolves much faster than pure Cu.",
    "group": "master"
   },
   {
    "id": "al-33cu",
    "name": "Al-33Cu",
    "balance": "Al",
    "composition": {
     "Cu": 33
    },
    "note": "Al-Cu eutectic composition; low melting point.",
    "group": "master"
   },
   {
    "id": "al-50si",
    "name": "Al-50Si",
    "balance": "Al",
    "composition": {
     "Si": 50
    },
    "note": "Silicon addition; far quicker to dissolve than lump Si.",
    "group": "master"
   },
   {
    "id": "al-20si",
    "name": "Al-20Si",
    "balance": "Al",
    "composition": {
     "Si": 20
    },
    "note": "Silicon addition (dilute).",
    "group": "master"
   },
   {
    "id": "al-12si",
    "name": "Al-12Si",
    "balance": "Al",
    "composition": {
     "Si": 12
    },
    "note": "Near-eutectic Al-Si.",
    "group": "master"
   },
   {
    "id": "al-10mn",
    "name": "Al-10Mn",
    "balance": "Al",
    "composition": {
     "Mn": 10
    },
    "note": "Manganese addition.",
    "group": "master"
   },
   {
    "id": "al-20mn",
    "name": "Al-20Mn",
    "balance": "Al",
    "composition": {
     "Mn": 20
    },
    "note": "Manganese addition (concentrated).",
    "group": "master"
   },
   {
    "id": "al-10fe",
    "name": "Al-10Fe",
    "balance": "Al",
    "composition": {
     "Fe": 10
    },
    "note": "Iron addition.",
    "group": "master"
   },
   {
    "id": "al-20fe",
    "name": "Al-20Fe",
    "balance": "Al",
    "composition": {
     "Fe": 20
    },
    "note": "Iron addition (concentrated).",
    "group": "master"
   },
   {
    "id": "al-10cr",
    "name": "Al-10Cr",
    "balance": "Al",
    "composition": {
     "Cr": 10
    },
    "note": "Chromium addition.",
    "group": "master"
   },
   {
    "id": "al-20ni",
    "name": "Al-20Ni",
    "balance": "Al",
    "composition": {
     "Ni": 20
    },
    "note": "Nickel addition.",
    "group": "master"
   },
   {
    "id": "al-10ni",
    "name": "Al-10Ni",
    "balance": "Al",
    "composition": {
     "Ni": 10
    },
    "note": "Nickel addition (dilute).",
    "group": "master"
   },
   {
    "id": "al-10ti",
    "name": "Al-10Ti",
    "balance": "Al",
    "composition": {
     "Ti": 10
    },
    "note": "Titanium addition / grain refinement.",
    "group": "master"
   },
   {
    "id": "al-5ti",
    "name": "Al-5Ti",
    "balance": "Al",
    "composition": {
     "Ti": 5
    },
    "note": "Titanium addition / grain refinement.",
    "group": "master"
   },
   {
    "id": "al-5ti-1b",
    "name": "Al-5Ti-1B",
    "balance": "Al",
    "composition": {
     "Ti": 5,
     "B": 1
    },
    "note": "Grain refiner (TiB2 nuclei). Usually added as a fixed %.",
    "group": "master"
   },
   {
    "id": "al-3ti-1b",
    "name": "Al-3Ti-1B",
    "balance": "Al",
    "composition": {
     "Ti": 3,
     "B": 1
    },
    "note": "Grain refiner. Usually added as a fixed %.",
    "group": "master"
   },
   {
    "id": "al-3b",
    "name": "Al-3B",
    "balance": "Al",
    "composition": {
     "B": 3
    },
    "note": "Boron addition.",
    "group": "master"
   },
   {
    "id": "al-10sr",
    "name": "Al-10Sr",
    "balance": "Al",
    "composition": {
     "Sr": 10
    },
    "note": "Eutectic Si modifier.",
    "group": "master"
   },
   {
    "id": "al-15sr",
    "name": "Al-15Sr",
    "balance": "Al",
    "composition": {
     "Sr": 15
    },
    "note": "Eutectic Si modifier (concentrated).",
    "group": "master"
   },
   {
    "id": "al-10zr",
    "name": "Al-10Zr",
    "balance": "Al",
    "composition": {
     "Zr": 10
    },
    "note": "Zirconium addition.",
    "group": "master"
   },
   {
    "id": "al-10v",
    "name": "Al-10V",
    "balance": "Al",
    "composition": {
     "V": 10
    },
    "note": "Vanadium addition.",
    "group": "master"
   },
   {
    "id": "al-2sc",
    "name": "Al-2Sc",
    "balance": "Al",
    "composition": {
     "Sc": 2
    },
    "note": "Scandium addition.",
    "group": "master"
   },
   {
    "id": "al-10ce",
    "name": "Al-10Ce",
    "balance": "Al",
    "composition": {
     "Ce": 10
    },
    "note": "Cerium addition.",
    "group": "master"
   },
   {
    "id": "al-10la",
    "name": "Al-10La",
    "balance": "Al",
    "composition": {
     "La": 10
    },
    "note": "Lanthanum addition.",
    "group": "master"
   },
   {
    "id": "al-10ca",
    "name": "Al-10Ca",
    "balance": "Al",
    "composition": {
     "Ca": 10
    },
    "note": "Calcium addition.",
    "group": "master"
   },
   {
    "id": "al-10sb",
    "name": "Al-10Sb",
    "balance": "Al",
    "composition": {
     "Sb": 10
    },
    "note": "Antimony (Si modifier).",
    "group": "master"
   },
   {
    "id": "al-5be",
    "name": "Al-5Be",
    "balance": "Al",
    "composition": {
     "Be": 5
    },
    "note": "Beryllium addition. Be is TOXIC: use proper controls.",
    "group": "master"
   },
   {
    "id": "cu-15p",
    "name": "Cu-15P",
    "balance": "Cu",
    "composition": {
     "P": 15
    },
    "note": "Phosphorus addition / deoxidiser.",
    "group": "master"
   },
   {
    "id": "cu-30mn",
    "name": "Cu-30Mn",
    "balance": "Cu",
    "composition": {
     "Mn": 30
    },
    "note": "Manganese addition.",
    "group": "master"
   },
   {
    "id": "cu-10fe",
    "name": "Cu-10Fe",
    "balance": "Cu",
    "composition": {
     "Fe": 10
    },
    "note": "Iron addition.",
    "group": "master"
   },
   {
    "id": "cu-10cr",
    "name": "Cu-10Cr",
    "balance": "Cu",
    "composition": {
     "Cr": 10
    },
    "note": "Chromium addition.",
    "group": "master"
   },
   {
    "id": "cu-4be",
    "name": "Cu-4Be",
    "balance": "Cu",
    "composition": {
     "Be": 4
    },
    "note": "Beryllium addition. Be is TOXIC: use proper controls.",
    "group": "master"
   },
   {
    "id": "cu-50al",
    "name": "Cu-50Al",
    "balance": "Cu",
    "composition": {
     "Al": 50
    },
    "note": "Aluminium addition for bronzes.",
    "group": "master"
   },
   {
    "id": "mg-30zr",
    "name": "Mg-30Zr",
    "balance": "Mg",
    "composition": {
     "Zr": 30
    },
    "note": "Zirconium grain refiner for Al-free Mg alloys.",
    "group": "master"
   },
   {
    "id": "mg-30ca",
    "name": "Mg-30Ca",
    "balance": "Mg",
    "composition": {
     "Ca": 30
    },
    "note": "Calcium addition.",
    "group": "master"
   },
   {
    "id": "mg-30y",
    "name": "Mg-30Y",
    "balance": "Mg",
    "composition": {
     "Y": 30
    },
    "note": "Yttrium addition.",
    "group": "master"
   },
   {
    "id": "mg-30nd",
    "name": "Mg-30Nd",
    "balance": "Mg",
    "composition": {
     "Nd": 30
    },
    "note": "Neodymium addition.",
    "group": "master"
   },
   {
    "id": "mg-30gd",
    "name": "Mg-30Gd",
    "balance": "Mg",
    "composition": {
     "Gd": 30
    },
    "note": "Gadolinium addition.",
    "group": "master"
   },
   {
    "id": "mg-30ce",
    "name": "Mg-30Ce",
    "balance": "Mg",
    "composition": {
     "Ce": 30
    },
    "note": "Cerium addition.",
    "group": "master"
   },
   {
    "id": "mg-30la",
    "name": "Mg-30La",
    "balance": "Mg",
    "composition": {
     "La": 30
    },
    "note": "Lanthanum addition.",
    "group": "master"
   },
   {
    "id": "pure-Al",
    "name": "Pure Al (99.7%)",
    "balance": "Al",
    "composition": {
     "Others": 0.3
    },
    "note": "Commercially pure aluminium ingot.",
    "group": "pure"
   },
   {
    "id": "pure-Cu",
    "name": "Pure Cu (99.9%)",
    "balance": "Cu",
    "composition": {
     "Others": 0.1
    },
    "note": "Cathode / electrolytic copper.",
    "group": "pure"
   },
   {
    "id": "pure-Mg",
    "name": "Pure Mg (99.9%)",
    "balance": "Mg",
    "composition": {
     "Others": 0.1
    },
    "note": "Add late, plunged under the melt surface; oxidises readily.",
    "group": "pure"
   },
   {
    "id": "pure-Zn",
    "name": "Pure Zn (99.99%)",
    "balance": "Zn",
    "composition": {
     "Others": 0.01
    },
    "note": "Low melting point; volatile in copper alloys.",
    "group": "pure"
   },
   {
    "id": "pure-Si",
    "name": "Pure Si (99.5%)",
    "balance": "Si",
    "composition": {
     "Others": 0.5
    },
    "note": "Lump silicon; dissolves slowly (m.p. 1414 °C).",
    "group": "pure"
   },
   {
    "id": "pure-Sn",
    "name": "Pure Sn (99.9%)",
    "balance": "Sn",
    "composition": {
     "Others": 0.1
    },
    "note": "Low melting point; dissolves easily.",
    "group": "pure"
   },
   {
    "id": "pure-Pb",
    "name": "Pure Pb (99.9%)",
    "balance": "Pb",
    "composition": {
     "Others": 0.1
    },
    "note": "Free-machining addition. Pb is toxic.",
    "group": "pure"
   },
   {
    "id": "pure-Bi",
    "name": "Pure Bi (99.9%)",
    "balance": "Bi",
    "composition": {
     "Others": 0.1
    },
    "note": "Free-machining addition.",
    "group": "pure"
   },
   {
    "id": "pure-Ni",
    "name": "Pure Ni (99.9%)",
    "balance": "Ni",
    "composition": {
     "Others": 0.1
    },
    "note": "Electrolytic nickel.",
    "group": "pure"
   },
   {
    "id": "pure-Mn",
    "name": "Pure Mn (99.7%)",
    "balance": "Mn",
    "composition": {
     "Others": 0.3
    },
    "note": "Electrolytic manganese flake.",
    "group": "pure"
   },
   {
    "id": "pure-Fe",
    "name": "Pure Fe (99.8%)",
    "balance": "Fe",
    "composition": {
     "Others": 0.2
    },
    "note": "Low-carbon iron.",
    "group": "pure"
   },
   {
    "id": "pure-Ag",
    "name": "Pure Ag (99.9%)",
    "balance": "Ag",
    "composition": {
     "Others": 0.1
    },
    "note": "Silver addition.",
    "group": "pure"
   },
   {
    "id": "pure-Li",
    "name": "Pure Li (99.9%)",
    "balance": "Li",
    "composition": {
     "Others": 0.1
    },
    "note": "Very reactive: needs protective atmosphere.",
    "group": "pure"
   }
  ],
  "presets": [
   {
    "id": "a356",
    "name": "A356 (Al-7Si-0.35Mg)",
    "base": "Al",
    "target": {
     "Si": 7.0,
     "Mg": 0.35
    }
   },
   {
    "id": "a357",
    "name": "A357 (Al-7Si-0.55Mg)",
    "base": "Al",
    "target": {
     "Si": 7.0,
     "Mg": 0.55
    }
   },
   {
    "id": "a413",
    "name": "A413 / LM6 (Al-12Si)",
    "base": "Al",
    "target": {
     "Si": 12.0
    }
   },
   {
    "id": "319",
    "name": "319 (Al-6Si-3.5Cu)",
    "base": "Al",
    "target": {
     "Si": 6.0,
     "Cu": 3.5
    }
   },
   {
    "id": "2024",
    "name": "2024 (Al-4.4Cu-1.5Mg-0.6Mn)",
    "base": "Al",
    "target": {
     "Cu": 4.4,
     "Mg": 1.5,
     "Mn": 0.6
    }
   },
   {
    "id": "6061",
    "name": "6061 (Al-1Mg-0.6Si-0.28Cu-0.2Cr)",
    "base": "Al",
    "target": {
     "Mg": 1.0,
     "Si": 0.6,
     "Cu": 0.28,
     "Cr": 0.2
    }
   },
   {
    "id": "6063",
    "name": "6063 (Al-0.7Mg-0.4Si)",
    "base": "Al",
    "target": {
     "Mg": 0.7,
     "Si": 0.4
    }
   },
   {
    "id": "7075",
    "name": "7075 (Al-5.6Zn-2.5Mg-1.6Cu-0.23Cr)",
    "base": "Al",
    "target": {
     "Zn": 5.6,
     "Mg": 2.5,
     "Cu": 1.6,
     "Cr": 0.23
    }
   },
   {
    "id": "cuzn30",
    "name": "CuZn30 cartridge brass",
    "base": "Cu",
    "target": {
     "Zn": 30.0
    }
   },
   {
    "id": "cuzn37",
    "name": "CuZn37 yellow brass",
    "base": "Cu",
    "target": {
     "Zn": 37.0
    }
   },
   {
    "id": "cusn10",
    "name": "CuSn10 tin bronze",
    "base": "Cu",
    "target": {
     "Sn": 10.0
    }
   },
   {
    "id": "az91",
    "name": "AZ91 (Mg-9Al-0.7Zn-0.2Mn)",
    "base": "Mg",
    "target": {
     "Al": 9.0,
     "Zn": 0.7,
     "Mn": 0.2
    }
   },
   {
    "id": "am60",
    "name": "AM60 (Mg-6Al-0.3Mn)",
    "base": "Mg",
    "target": {
     "Al": 6.0,
     "Mn": 0.3
    }
   },
   {
    "id": "zamak3",
    "name": "Zamak 3 (Zn-4Al-0.04Mg)",
    "base": "Zn",
    "target": {
     "Al": 4.0,
     "Mg": 0.04
    }
   },
   {
    "id": "zamak5",
    "name": "Zamak 5 (Zn-4Al-1Cu-0.05Mg)",
    "base": "Zn",
    "target": {
     "Al": 4.0,
     "Cu": 1.0,
     "Mg": 0.05
    }
   }
  ],
  "others_key": "Others"
 },
 "preferences": {
  "Al": {
   "Cu": [
    "al-50cu",
    "al-33cu",
    "pure-Cu"
   ],
   "Si": [
    "al-50si",
    "al-20si",
    "al-12si",
    "pure-Si"
   ],
   "Mg": [
    "pure-Mg"
   ],
   "Zn": [
    "pure-Zn"
   ],
   "Mn": [
    "al-10mn",
    "al-20mn",
    "pure-Mn"
   ],
   "Fe": [
    "al-10fe",
    "al-20fe",
    "pure-Fe"
   ],
   "Cr": [
    "al-10cr"
   ],
   "Ni": [
    "al-20ni",
    "al-10ni",
    "pure-Ni"
   ],
   "Ti": [
    "al-10ti",
    "al-5ti"
   ],
   "B": [
    "al-3b"
   ],
   "Sr": [
    "al-10sr",
    "al-15sr"
   ],
   "Zr": [
    "al-10zr"
   ],
   "V": [
    "al-10v"
   ],
   "Sc": [
    "al-2sc"
   ],
   "Ce": [
    "al-10ce"
   ],
   "La": [
    "al-10la"
   ],
   "Ca": [
    "al-10ca"
   ],
   "Sb": [
    "al-10sb"
   ],
   "Be": [
    "al-5be"
   ],
   "Sn": [
    "pure-Sn"
   ],
   "Pb": [
    "pure-Pb"
   ],
   "Bi": [
    "pure-Bi"
   ],
   "Ag": [
    "pure-Ag"
   ],
   "Li": [
    "pure-Li"
   ]
  },
  "Cu": {
   "Zn": [
    "pure-Zn"
   ],
   "Sn": [
    "pure-Sn"
   ],
   "Pb": [
    "pure-Pb"
   ],
   "Bi": [
    "pure-Bi"
   ],
   "Ni": [
    "pure-Ni"
   ],
   "P": [
    "cu-15p"
   ],
   "Mn": [
    "cu-30mn",
    "pure-Mn"
   ],
   "Fe": [
    "cu-10fe",
    "pure-Fe"
   ],
   "Cr": [
    "cu-10cr"
   ],
   "Be": [
    "cu-4be"
   ],
   "Al": [
    "pure-Al",
    "cu-50al"
   ],
   "Si": [
    "pure-Si"
   ],
   "Ag": [
    "pure-Ag"
   ]
  },
  "Mg": {
   "Al": [
    "pure-Al"
   ],
   "Zn": [
    "pure-Zn"
   ],
   "Mn": [
    "al-10mn",
    "al-20mn",
    "pure-Mn"
   ],
   "Zr": [
    "mg-30zr"
   ],
   "Ca": [
    "mg-30ca"
   ],
   "Y": [
    "mg-30y"
   ],
   "Nd": [
    "mg-30nd"
   ],
   "Gd": [
    "mg-30gd"
   ],
   "Ce": [
    "mg-30ce"
   ],
   "La": [
    "mg-30la"
   ],
   "Si": [
    "pure-Si"
   ],
   "Cu": [
    "pure-Cu"
   ],
   "Ni": [
    "pure-Ni"
   ],
   "Li": [
    "pure-Li"
   ]
  },
  "Zn": {
   "Al": [
    "pure-Al"
   ],
   "Cu": [
    "al-50cu",
    "pure-Cu"
   ],
   "Mg": [
    "pure-Mg"
   ],
   "Pb": [
    "pure-Pb"
   ],
   "Sn": [
    "pure-Sn"
   ],
   "Ni": [
    "pure-Ni"
   ],
   "Ag": [
    "pure-Ag"
   ]
  }
 },
 "reasons": {
  "Al|Cu": "Copper has a high melting point and dissolves slowly as pure metal; an Al-Cu master alloy dissolves quickly at normal melt temperature.",
  "Al|Si": "Lump silicon (m.p. 1414 °C) dissolves slowly; a concentrated Al-Si master alloy dissolves easily and keeps the addition small.",
  "Al|Mg": "Magnesium is normally added as pure metal, late in the melt, plunged below the surface (it oxidises readily — consider a recovery below 100 %).",
  "Al|Zn": "Zinc melts at 420 °C and dissolves readily, so it is added as pure metal.",
  "Al|Mn": "Manganese dissolves very slowly as pure metal; Al-Mn master alloy is standard practice.",
  "Al|Fe": "Iron is added through an Al-Fe master alloy; pure iron dissolves very slowly in aluminium.",
  "Al|Cr": "Chromium is a high-melting element and is added through Al-Cr master alloy.",
  "Al|Ti": "Titanium is added through Al-Ti master alloy (also acts as a grain refiner).",
  "Al|Sr": "Strontium (eutectic modifier) is added through Al-Sr master alloy.",
  "Al|Zr": "Zirconium is a high-melting element and is added through Al-Zr master alloy.",
  "Al|Ni": "Nickel is added through Al-Ni master alloy for quick dissolution.",
  "Cu|Zn": "Zinc is added as pure metal near the end of melting — it boils at 907 °C, so expect some loss (set a recovery below 100 %).",
  "Cu|Sn": "Tin melts at 232 °C and dissolves readily, so it is added as pure metal.",
  "Cu|P": "Phosphorus is added through Cu-P master alloy (also deoxidises the melt).",
  "Mg|Al": "Aluminium dissolves readily in molten magnesium and is added as pure metal.",
  "Mg|Zn": "Zinc dissolves readily and is added as pure metal.",
  "Mg|Mn": "Manganese is commonly introduced through Al-Mn master alloy in Al-containing Mg alloys; its aluminium is counted towards the Al target automatically.",
  "Mg|Zr": "Zirconium (grain refiner for Al-free Mg alloys) is added through a Mg-Zr master alloy.",
  "Zn|Al": "Aluminium is added as pure metal.",
  "Zn|Cu": "Copper is added through Al-Cu master alloy, which dissolves far more easily than pure copper; its aluminium is counted towards the Al target automatically.",
  "Zn|Mg": "Magnesium is added as pure metal in very small amounts (oxidation loss is likely — consider a recovery below 100 %)."
 }
};

/* ===========================================================================
 * CastComp browser engine — created by MUHAMMAD AHMED.
 * A line-by-line JavaScript port of the Python engine (engine/solver.py,
 * engine/calculator.py, engine/suggest.py). It lets the program run from a
 * plain web link (e.g. GitHub Pages) where Python cannot run. Its results
 * are cross-checked against the Python engine by tests/cross_check.py.
 * ======================================================================== */
(function (global) {
  "use strict";

  const LIB = CAST_DATA.library;
  const ELEMENTS = LIB.elements;
  const OTHERS = LIB.others_key;
  const PREFERENCES = CAST_DATA.preferences;
  const REASONS = CAST_DATA.reasons;
  const REF_MELT = 1000.0;
  const SOLVE_TOL = 1e-6;
  const EPS = 1e-12;

  class InputError extends Error {}

  /* ---------- Python-compatible helpers ---------- */
  // CPython (3.12+) float sum: Neumaier compensated summation
  function psum(arr) {
    let s = 0.0, c = 0.0;
    for (const x of arr) {
      const t = s + x;
      if (Math.abs(s) >= Math.abs(x)) c += (s - t) + x; else c += (x - t) + s;
      s = t;
    }
    if (c && Number.isFinite(c)) s += c;
    return s;
  }
  const copysign = (a, b) => ((b < 0 || Object.is(b, -0)) ? -Math.abs(a) : Math.abs(a));
  function pyRepr(v) {
    if (v === null || v === undefined) return "None";
    if (typeof v === "boolean") return v ? "True" : "False";
    return String(v);
  }
  // Python "%g"-style formatting: p significant digits, exact binary value, ties half-to-even
  function fmtG(x, p = 6) {
    if (x === 0) return Object.is(x, -0) ? "-0" : "0";
    if (!Number.isFinite(x)) return Number.isNaN(x) ? "nan" : (x > 0 ? "inf" : "-inf");
    const neg = x < 0;
    const ax = Math.abs(x);
    const strip = (t) => (t.includes(".") ? t.replace(/0+$/, "").replace(/\.$/, "") : t);
    let mant, lead;
    if (ax >= 1e21 || ax < 1e-30) {                    // not reachable in practice; use JS rounding
      const ex = ax.toExponential(p - 1);
      mant = ex.split("e")[0].replace(".", ""); lead = parseInt(ex.split("e")[1], 10);
    } else {
      const [ip, fp] = ax.toFixed(100).split(".");     // exact decimal expansion
      let digits;
      if (ip !== "0") { lead = ip.length - 1; digits = ip + fp; }
      else { const k = fp.search(/[1-9]/); lead = -(k + 1); digits = fp.slice(k); }
      let keep = BigInt(digits.slice(0, p).padEnd(p, "0"));
      const rest = digits.slice(p);
      const first = rest[0] || "0", tail = rest.slice(1).replace(/0+$/, "");
      if (first > "5" || (first === "5" && (tail.length > 0 || keep % 2n === 1n))) keep += 1n;
      if (keep === 10n ** BigInt(p)) { keep = 10n ** BigInt(p - 1); lead += 1; }
      mant = keep.toString();
    }
    let out;
    if (lead < -4 || lead >= p) {
      out = strip(mant[0] + "." + mant.slice(1)) + "e" + (lead < 0 ? "-" : "+") + String(Math.abs(lead)).padStart(2, "0");
    } else if (lead >= 0) {
      out = strip(mant.slice(0, lead + 1) + "." + mant.slice(lead + 1));
    } else {
      out = strip("0." + "0".repeat(-lead - 1) + mant);
    }
    return (neg ? "-" : "") + out;
  }
  // Python "%.<d>f": exact binary value, ties rounded half-to-even
  function fmtF(x, d) {
    if (!Number.isFinite(x)) return Number.isNaN(x) ? "nan" : (x > 0 ? "inf" : "-inf");
    const neg = x < 0 || Object.is(x, -0);
    const ex = Math.abs(x).toFixed(100);              // exact decimal expansion (for |x| >= 2^-48)
    const [ip, fp] = ex.split(".");
    const keep = BigInt(ip + fp.slice(0, d));
    const rest = fp.slice(d);
    let q = keep;
    const first = rest[0] || "0";
    const tail = rest.slice(1).replace(/0+$/, "");
    if (first > "5" || (first === "5" && (tail.length > 0 || (keep % 2n) === 1n))) q += 1n;
    let str = q.toString().padStart(d + 1, "0");
    str = d > 0 ? `${str.slice(0, -d)}.${str.slice(-d)}` : str;
    return (neg ? "-" : "") + str;
  }
  function fmtList(items) {
    items = [...items];
    if (items.length <= 1) return items.join("");
    return items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
  }
  // round half-up on the shortest decimal representation (= Python Decimal(repr(x)).quantize)
  function roundStep(value, step) {
    const d = step >= 1 ? 0 : step >= 0.1 ? 1 : step >= 0.01 ? 2 : 3;
    const neg = value < 0 || Object.is(value, -0);
    const s = String(Math.abs(value));
    const m = /^(\d+)(?:\.(\d+))?(?:e([+-]\d+))?$/.exec(s);
    if (!m) return value;
    const digits = (m[1] + (m[2] || "")).replace(/^0+(?=\d)/, "");
    const pointPos = m[1].length + (m[3] ? parseInt(m[3], 10) : 0) - (m[1] + (m[2] || "")).length + digits.length;
    const drop = digits.length - pointPos - d;
    if (drop <= 0) return value;
    const N = BigInt(digits);
    const P = 10n ** BigInt(drop);
    let q = N / P;
    if ((N % P) * 2n >= P) q += 1n;
    const r = Number(`${q}e-${d}`);
    return neg ? -r : r;
  }
  function num(v, what) {
    let f;
    if (typeof v === "number") f = v;
    else if (typeof v === "boolean") f = v ? 1 : 0;
    else if (typeof v === "string") {
      const t = v.trim().replace(/_/g, "");
      if (/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(t)) f = Number(t);
      else if (/^[+-]?(inf|infinity|nan)$/i.test(t)) f = NaN;
      else throw new InputError(`${what}: '${v}' is not a number.`);
    } else throw new InputError(`${what}: '${pyRepr(v)}' is not a number.`);
    if (!Number.isFinite(f)) throw new InputError(`${what}: invalid number.`);
    return f;
  }
  function checkSymbol(sym, what) {
    if (typeof sym !== "string" || !sym.trim()) throw new InputError(`${what}: element symbol is empty.`);
    sym = sym.trim();
    sym = sym[0].toUpperCase() + sym.slice(1).toLowerCase();
    if (sym === OTHERS) return sym;
    if (!(sym in ELEMENTS)) throw new InputError(`${what}: '${sym}' is not a recognised element symbol.`);
    return sym;
  }
  const get = (o, k, d = 0) => (Object.prototype.hasOwnProperty.call(o, k) ? o[k] : d);
  const isObj = (o) => o !== null && typeof o === "object" && !Array.isArray(o);

  /* ---------- solver (Householder QR with pivoting, NNLS) ---------- */
  function qrPivot(A) {
    const m = A.length, n = m ? A[0].length : 0;
    const R = A.map((row) => row.slice());
    const perm = [...Array(n).keys()];
    const reflectors = [];
    const colNorms = [];
    for (let j = 0; j < n; j++) colNorms.push(Math.sqrt(psum(R.map((row) => row[j] * row[j]))));
    const refNorm = colNorms.length ? Math.max(...colNorms) : 0.0;
    const tol = Math.max(m, n) * EPS * Math.max(refNorm, 1.0);
    let rank = 0;
    for (let k = 0; k < Math.min(m, n); k++) {
      let best = -1.0, bestJ = k;
      for (let j = k; j < n; j++) {
        const vals = []; for (let i = k; i < m; i++) vals.push(R[i][j] * R[i][j]);
        const s = Math.sqrt(psum(vals));
        if (s > best) { best = s; bestJ = j; }
      }
      if (best <= tol) break;
      if (bestJ !== k) {
        for (const row of R) { const t = row[k]; row[k] = row[bestJ]; row[bestJ] = t; }
        const t = perm[k]; perm[k] = perm[bestJ]; perm[bestJ] = t;
      }
      const x = []; for (let i = k; i < m; i++) x.push(R[i][k]);
      const alpha = -copysign(Math.sqrt(psum(x.map((v) => v * v))), x[0] !== 0 ? x[0] : 1.0);
      const v = x.slice(); v[0] -= alpha;
      const vnorm2 = psum(v.map((t) => t * t));
      if (vnorm2 > 0) {
        for (let j = k; j < n; j++) {
          const prods = []; for (let i = k; i < m; i++) prods.push(v[i - k] * R[i][j]);
          const f = 2.0 * psum(prods) / vnorm2;
          for (let i = k; i < m; i++) R[i][j] -= f * v[i - k];
        }
      }
      reflectors.push([k, v, vnorm2]);
      rank += 1;
    }
    function applyQt(b) {
      const y = b.slice();
      for (const [k, v, vnorm2] of reflectors) {
        if (vnorm2 === 0) continue;
        const prods = []; for (let i = k; i < m; i++) prods.push(v[i - k] * y[i]);
        const f = 2.0 * psum(prods) / vnorm2;
        for (let i = k; i < m; i++) y[i] -= f * v[i - k];
      }
      return y;
    }
    return { R, applyQt, perm, rank };
  }
  function backSub(R, y, r, n) {
    const z = new Array(n).fill(0.0);
    for (let i = r - 1; i >= 0; i--) {
      const prods = []; for (let j = i + 1; j < r; j++) prods.push(R[i][j] * z[j]);
      z[i] = (y[i] - psum(prods)) / R[i][i];
    }
    return z;
  }
  function lstsq(A, b) {
    const m = A.length, n = m ? A[0].length : 0;
    if (n === 0) return [];
    const { R, applyQt, perm, rank: r } = qrPivot(A);
    const z = backSub(R, applyQt(b.slice()), r, n);
    const x = new Array(n).fill(0.0);
    for (let k = 0; k < n; k++) x[perm[k]] = z[k];
    const res = []; for (let i = 0; i < m; i++) { const p = []; for (let j = 0; j < n; j++) p.push(A[i][j] * x[j]); res.push(b[i] - psum(p)); }
    if (res.some((t) => Math.abs(t) > 0)) {
      const z2 = backSub(R, applyQt(res), r, n);
      for (let k = 0; k < n; k++) x[perm[k]] += z2[k];
    }
    return x;
  }
  function rankOf(A) { return (!A.length || !A[0].length) ? 0 : qrPivot(A).rank; }
  function nnls(A, b) {
    const m = A.length, n = m ? A[0].length : 0;
    if (n === 0) return [];
    const maxIter = 30 * n + 50;
    const scale = Math.max(1.0, b.length ? Math.max(...b.map(Math.abs)) : 1.0);
    const tol = 1e-10 * scale;
    const residual = (x) => { const r = []; for (let i = 0; i < m; i++) { const p = []; for (let j = 0; j < n; j++) p.push(A[i][j] * x[j]); r.push(b[i] - psum(p)); } return r; };
    const gradient = (x) => { const r = residual(x); const g = []; for (let j = 0; j < n; j++) { const p = []; for (let i = 0; i < m; i++) p.push(A[i][j] * r[i]); g.push(psum(p)); } return g; };
    let x = new Array(n).fill(0.0);
    let P = [], Z = [...Array(n).keys()];
    let w = gradient(x);
    let it = 0;
    const argmax = (L) => { let bj = L[0]; for (const j of L) if (w[j] > w[bj]) bj = j; return bj; };
    while (Z.length && Math.max(...Z.map((j) => w[j])) > tol && it < maxIter) {
      it += 1;
      const t = argmax(Z);
      Z.splice(Z.indexOf(t), 1);
      P.push(t);
      while (true) {
        it += 1;
        const sub = A.map((row) => P.map((j) => row[j]));
        const sP = lstsq(sub, b);
        const s = new Array(n).fill(0.0);
        P.forEach((j, idx) => { s[j] = sP[idx]; });
        if (P.every((j) => s[j] > 0) || it > maxIter) { x = s; break; }
        let alpha = Infinity;
        for (const j of P) if (s[j] <= 0) alpha = Math.min(alpha, x[j] / (x[j] - s[j]));
        x = x.map((xj, j) => xj + alpha * (s[j] - xj));
        for (const j of P.slice()) {
          if (x[j] <= tol * 1e-3) { x[j] = 0.0; P.splice(P.indexOf(j), 1); Z.push(j); }
        }
        if (!P.length) break;
      }
      w = gradient(x);
    }
    return x.map((v) => Math.max(0.0, v));
  }

  /* ---------- input parsing ---------- */
  function parseBase(base) {
    if (!isObj(base)) throw new InputError("Base metal is missing.");
    const el = checkSymbol(base.element, "Base metal");
    if (el === OTHERS) throw new InputError("Base metal must be an element.");
    const purity = num(base.purity, "Base metal purity");
    if (!(purity > 0 && purity <= 100)) throw new InputError("Base metal purity must be greater than 0 and at most 100 %.");
    const imps = {};
    for (const [sym, v] of Object.entries(base.impurities || {})) {
      const s = checkSymbol(sym, "Base metal impurity");
      if (s === el || s === OTHERS) throw new InputError(`Base metal impurity '${s}' is not allowed (it is the base element or 'Others').`);
      const val = num(v, `Impurity ${s} in base metal`);
      if (val < 0) throw new InputError(`Impurity ${s} in base metal cannot be negative.`);
      if (val > 0) imps[s] = get(imps, s, 0.0) + val;
    }
    const totalImp = psum(Object.values(imps));
    const allowed = 100.0 - purity;
    if (totalImp > allowed + 1e-9) {
      throw new InputError(`Listed base-metal impurities add up to ${fmtG(totalImp)} %, but a purity of ${fmtG(purity)} % ` +
        `leaves only ${fmtG(allowed, 6)} % for all impurities.`);
    }
    const vec = { [el]: purity / 100.0 };
    for (const [s, v] of Object.entries(imps)) vec[s] = v / 100.0;
    const rest = (allowed - totalImp) / 100.0;
    if (rest > 1e-15) vec[OTHERS] = rest;
    return { element: el, purity, impurities: imps, vector: vec, name: `${get(ELEMENTS, el, el)} base metal (${fmtG(purity)}%)` };
  }
  function parseTargets(target, baseEl) {
    if (!isObj(target) || !Object.keys(target).length) throw new InputError("Enter the target composition (at least one alloying element).");
    const out = {};
    for (const [sym, v] of Object.entries(target)) {
      const s = checkSymbol(sym, "Target composition");
      if (s === OTHERS) throw new InputError("'Others' cannot be a target element.");
      if (s === baseEl) throw new InputError(`${s} is the base metal: it is the balance and cannot be given a target %.`);
      const val = num(v, `Target ${s}`);
      if (val < 0) throw new InputError(`Target ${s} cannot be negative.`);
      if (s in out) throw new InputError(`Element ${s} is entered twice in the target composition.`);
      if (val > 0) out[s] = val;
    }
    if (!Object.keys(out).length) throw new InputError("All target values are zero — enter at least one alloying element.");
    const total = psum(Object.values(out));
    if (total >= 100) throw new InputError(`Alloying elements add up to ${fmtG(total)} % — they must be below 100 % (the base metal is the balance).`);
    return out;
  }
  function parseAdditions(adds) {
    const out = [];
    (adds || []).forEach((a, n) => {
      const name = String(a.name || `Addition ${n + 1}`);
      const bal = checkSymbol(a.balance, `${name} balance element`);
      if (bal === OTHERS) throw new InputError(`${name}: the balance element must be a real element.`);
      const comp = {};
      for (const [sym, v] of Object.entries(a.composition || {})) {
        const s = checkSymbol(sym, `${name} composition`);
        const val = num(v, `${name}: ${s} content`);
        if (val < 0) throw new InputError(`${name}: ${s} content cannot be negative.`);
        if (val > 0) comp[s] = get(comp, s, 0.0) + val;
      }
      const listed = psum(Object.entries(comp).filter(([s]) => s !== bal).map(([, v]) => v));
      if (listed > 100 + 1e-9) throw new InputError(`${name}: listed elements add up to ${fmtG(listed)} % (more than 100 %).`);
      const vec = {};
      for (const [s, v] of Object.entries(comp)) if (s !== bal) vec[s] = v / 100.0;
      const balFrac = (100.0 - listed) / 100.0;
      if (balFrac > 1e-15) vec[bal] = balFrac;
      const mode = a.mode === undefined ? "calc" : a.mode;
      if (mode !== "calc" && mode !== "fixed") throw new InputError(`${name}: unknown mode '${pyRepr(mode)}'.`);
      let fixedPct = 0.0;
      if (mode === "fixed") {
        fixedPct = num(a.fixed_pct, `${name}: fixed addition %`);
        if (!(fixedPct >= 0 && fixedPct < 100)) throw new InputError(`${name}: fixed addition must be between 0 and 100 % of the charge.`);
      }
      out.push({ id: a.id || `add${n}`, name, balance: bal, composition: comp, vector: vec, mode, fixed_pct: fixedPct });
    });
    if (!out.length) throw new InputError("Select at least one master alloy / addition.");
    return out;
  }
  function parseRecovery(rec) {
    const out = {};
    for (const [sym, v] of Object.entries(rec || {})) {
      const s = checkSymbol(sym, "Recovery");
      const val = num(v, `Recovery of ${s}`);
      if (!(val > 0 && val <= 100)) throw new InputError(`Recovery of ${s} must be greater than 0 and at most 100 %.`);
      out[s] = val / 100.0;
    }
    return out;
  }

  /* ---------- core ---------- */
  // masses / vectors are Maps keyed by source id, in the same order as the Python dicts
  function composition(masses, vectors, rec) {
    const mm = {};
    for (const [s, g] of masses) for (const [e, f] of Object.entries(vectors.get(s))) mm[e] = get(mm, e, 0.0) + g * f;
    const total = psum([...masses.values()]);
    const after = {};
    for (const [e, v] of Object.entries(mm)) after[e] = v * get(rec, e, 1.0);
    const cast = psum(Object.values(after));
    const chargePct = {}, finalPct = {};
    for (const [e, v] of Object.entries(mm)) chargePct[e] = total ? 100.0 * v / total : 0.0;
    for (const [e, v] of Object.entries(after)) finalPct[e] = cast ? 100.0 * v / cast : 0.0;
    return { chargePct, finalPct, total, cast, m: mm };
  }
  function solve(base, targets, adds, rec, M) {
    const t = {}; for (const [j, v] of Object.entries(targets)) t[j] = v / 100.0;
    const r = (e) => get(rec, e, 1.0);
    const surv = (vec) => psum(Object.entries(vec).map(([e, f]) => r(e) * f));
    const g = (vec, j) => r(j) * get(vec, j, 0.0) - t[j] * surv(vec);
    const calc = adds.filter((a) => a.mode === "calc");
    const fixed = adds.filter((a) => a.mode === "fixed");
    const bvec = base.vector;
    const eqElems = Object.keys(targets).filter((j) => calc.some((a) => get(a.vector, j, 0) > 0));
    const F = new Map(); for (const a of fixed) F.set(a.id, M * a.fixed_pct / 100.0);
    const x = new Map(); for (const a of calc) x.set(a.id, 0.0);
    let rankDef = false;
    if (eqElems.length && calc.length) {
      const A = eqElems.map((j) => calc.map((a) => g(a.vector, j) - g(bvec, j)));
      const b = eqElems.map((j) => -M * g(bvec, j) - psum(fixed.map((k) => F.get(k.id) * (g(k.vector, j) - g(bvec, j)))));
      const sol = nnls(A, b);
      calc.forEach((a, i) => x.set(a.id, sol[i]));
      // only alloys that supply a target element can make the split non-unique
      const useful = calc.map((a, i) => i).filter((i) => eqElems.some((j) => get(calc[i].vector, j, 0) > 0));
      rankDef = rankOf(A.map((row) => useful.map((i) => row[i]))) < useful.length;
    }
    const xb = M - psum([...x.values()]) - psum([...F.values()]);
    return { x, F, xb, eqElems, rankDef };
  }

  function calculate(payload) {
    const base = parseBase(payload.base);
    const targets = parseTargets(payload.target, base.element);
    const adds = parseAdditions(payload.additions);
    const rec = parseRecovery(payload.recovery);
    const W = num(payload.casting_weight_g === undefined ? REF_MELT : payload.casting_weight_g, "Casting weight");
    if (W <= 0) throw new InputError("Casting weight must be greater than zero.");
    const allowance = num(payload.allowance_pct === undefined ? 0 : payload.allowance_pct, "Melt allowance");
    if (!(allowance >= 0 && allowance < 1000)) throw new InputError("Melt allowance must be between 0 and 1000 %.");
    const precision = num(payload.precision === undefined ? 0.01 : payload.precision, "Weighing resolution");
    if (![1.0, 0.1, 0.01, 0.001].includes(precision)) throw new InputError("Weighing resolution must be 1, 0.1, 0.01 or 0.001 g.");
    const M = W * (1.0 + allowance / 100.0);
    for (const a of adds) {
      if (a.balance === base.element && !Object.keys(a.composition).length) throw new InputError(`${a.name} contains only the base metal — it is not an addition.`);
    }
    const warnings = [], notes = [];
    const calc = adds.filter((a) => a.mode === "calc");
    const missing = [], uncontrolled = [];
    for (const j of Object.keys(targets)) {
      if (calc.some((a) => get(a.vector, j, 0) > 0)) continue;
      const others = adds.filter((a) => a.mode === "fixed" && get(a.vector, j, 0) > 0).map((a) => a.name);
      if (get(base.vector, j, 0) > 0) others.unshift("the base metal");
      if (others.length) uncontrolled.push([j, others]); else missing.push(j);
    }
    if (missing.length) {
      return { ok: false, error_type: "missing", missing,
        message: `No selected master alloy contains ${fmtList(missing)}. ` +
          `Add a master alloy for ${missing.length === 1 ? "this element" : "these elements"} or use 'Suggest master alloys'.` };
    }
    for (const [j, src] of uncontrolled) {
      warnings.push(`${j} is not supplied by any 'calculated' master alloy — it only comes from ${fmtList(src)}, so its level cannot be adjusted. Check the result below.`);
    }

    const { x, F, xb, eqElems, rankDef } = solve(base, targets, adds, rec, REF_MELT);
    const vectors = new Map([["__base__", base.vector]]);
    for (const a of adds) vectors.set(a.id, a.vector);
    const exact = new Map([["__base__", xb], ...x, ...F]);
    const totalAdd = psum([...x.values()]) + psum([...F.values()]);
    if (xb < -1e-9 * REF_MELT) {
      const big = [...x, ...F].map(([k, v]) => [v, adds.find((a) => a.id === k).name]);
      big.sort((p, q) => (q[0] - p[0]) || (q[1] < p[1] ? -1 : q[1] > p[1] ? 1 : 0));
      return { ok: false, error_type: "too_dilute",
        message: `Impossible with these master alloys: they would need ${fmtF(totalAdd, 2)} g of additions in a 1000 g melt, ` +
          `leaving no room for base metal (${fmtF(xb, 2)} g). The master alloys are too dilute for this composition — ` +
          `choose more concentrated ones (largest additions: ` + big.slice(0, 3).map(([v, n]) => `${n} ${fmtF(v, 1)} g`).join(", ") + ")." };
    }

    const finalExact = composition(exact, vectors, rec).finalPct;
    const unmet = [];
    for (const [j, tv] of Object.entries(targets)) {
      const got = get(finalExact, j, 0.0);
      if (Math.abs(got - tv) > SOLVE_TOL) {
        unmet.push(j);
        if (got > tv) {
          const srcs = [];
          if (get(base.vector, j, 0) > 0) srcs.push("the base metal");
          for (const a of adds) {
            if (get(a.vector, j, 0) > 0 && (a.mode === "fixed" || !(j in a.composition) || Object.keys(a.composition).length > 1)) srcs.push(a.name);
          }
          const why = srcs.length ? ` Too much ${j} already enters from ${fmtList(srcs)}.` : "";
          warnings.push(`${j} cannot be brought down to ${fmtG(tv)} % — best possible is ${fmtF(got, 4)} %.${why} ` +
            `Use a purer base metal, a smaller fixed addition, or a master alloy without ${j}.`);
        } else {
          warnings.push(`${j} cannot reach ${fmtG(tv)} % with the selected master alloys (best possible ${fmtF(got, 4)} %). ` +
            `The additions conflict with other targets — try a more concentrated master alloy for ${j}.`);
        }
      }
    }
    if (rankDef) {
      const shared = [];
      for (const j of eqElems) {
        const names = calc.filter((a) => get(a.vector, j, 0) > 0).map((a) => a.name);
        if (names.length > 1) shared.push([j, names]);
      }
      const detail = shared.map(([j, n]) => `${j}: ${n.join(", ")}`).join("; ");
      warnings.push("More than one 'calculated' master alloy supplies the same element" + (detail ? ` (${detail})` : "") +
        ", so the split between them is not unique. One valid split is shown. To control it, set one of them to 'Fixed addition'.");
    }
    for (const a of calc) if (x.get(a.id) <= 1e-9) notes.push(`${a.name} is not needed for this composition (0 g).`);

    function column(Mcol) {
      const s = Mcol / REF_MELT;
      const Mr = roundStep(Mcol, precision);
      const masses = new Map();
      for (const a of adds) masses.set(a.id, roundStep(exact.get(a.id) * s, precision));
      masses.set("__base__", roundStep(Mr - psum([...masses.values()]), precision));
      return [masses, Mr];
    }
    const [refM, refTotal] = column(REF_MELT);
    const [actM, actTotal] = column(M);
    if (actM.get("__base__") < 0 || refM.get("__base__") < 0) {
      return { ok: false, error_type: "too_dilute", message: "After rounding, no base metal is left — the master alloys are too dilute." };
    }
    const rows = [{ key: "__base__", name: base.name, role: "Base metal", mode: "balance",
      per_kg: refM.get("__base__"), actual: actM.get("__base__"), per_kg_exact: exact.get("__base__"),
      pct_of_charge: 100.0 * exact.get("__base__") / REF_MELT }];
    for (const a of adds) {
      const isPure = a.balance !== base.element && Object.keys(a.composition).every((k) => k === OTHERS);
      const role = a.mode === "fixed" ? "Fixed addition" : (isPure ? "Pure metal" : "Master alloy");
      rows.push({ key: a.id, name: a.name, role, mode: a.mode, fixed_pct: a.fixed_pct,
        per_kg: refM.get(a.id), actual: actM.get(a.id), per_kg_exact: exact.get(a.id),
        pct_of_charge: 100.0 * exact.get(a.id) / REF_MELT });
    }

    const act = composition(actM, vectors, rec);
    const hasLoss = Object.values(rec).some((v) => v < 1.0);
    const compRows = [];
    const order = Object.keys(targets).concat(Object.keys(act.finalPct)
      .filter((e) => !(e in targets) && e !== base.element && e !== OTHERS && act.finalPct[e] > 0).sort());
    for (const e of order) {
      const tv = e in targets ? targets[e] : null;
      const got = get(act.finalPct, e, 0.0);
      let dev, status, kind;
      if (tv !== null) {
        dev = got - tv;
        const tol = Math.max(5e-4, 1e-3 * tv);
        status = unmet.includes(e) ? "not_met" : (Math.abs(dev) <= tol ? "ok" : "check");
        kind = "target";
      } else {
        dev = null; status = "info";
        kind = get(base.vector, e, 0) > 0 ? "impurity" : "incidental";
      }
      compRows.push({ element: e, name: get(ELEMENTS, e, e), target: tv, charge_pct: get(act.chargePct, e, 0.0),
        final_pct: got, deviation: dev, status, kind });
    }
    if (get(act.finalPct, OTHERS, 0) > 0) {
      compRows.push({ element: OTHERS, name: "Other impurities", target: null, charge_pct: get(act.chargePct, OTHERS, 0.0),
        final_pct: act.finalPct[OTHERS], deviation: null, status: "info", kind: "impurity" });
    }
    compRows.push({ element: base.element, name: get(ELEMENTS, base.element, base.element),
      target: 100.0 - psum(Object.values(targets)), charge_pct: get(act.chargePct, base.element, 0.0),
      final_pct: get(act.finalPct, base.element, 0.0), deviation: null, status: "info", kind: "balance" });

    const incid = compRows.filter((r) => r.kind === "incidental" && r.final_pct > 0).map((r) => r.element);
    if (incid.length) {
      notes.push(`${fmtList(incid)} ${incid.length === 1 ? "is" : "are"} not in your target but come${incid.length === 1 ? "s" : ""} in with the master alloys (shown as 'incidental').`);
    }
    if (compRows.some((r) => r.status === "check")) warnings.push("Some elements deviate slightly after rounding the weights — use a finer weighing resolution.");

    const ref = composition(exact, vectors, rec);
    const names = new Map([["__base__", base.name]]); for (const a of adds) names.set(a.id, a.name);
    const breakdown = [];
    for (const e of Object.keys(targets)) {
      const parts = [];
      for (const [s, gr] of exact) {
        const f = get(vectors.get(s), e, 0.0);
        if (f > 0 && gr > 0) parts.push({ source: names.get(s), grams_material: gr, fraction_pct: 100 * f, grams_element: gr * f });
      }
      breakdown.push({ element: e, target_pct: targets[e], recovery_pct: 100 * get(rec, e, 1.0), parts,
        charged_g: get(ref.m, e, 0.0), retained_g: get(ref.m, e, 0.0) * get(rec, e, 1.0),
        cast_weight_g: ref.cast, final_pct: get(ref.finalPct, e, 0.0) });
    }
    if (hasLoss) notes.push(`With the melt losses entered, a ${fmtG(actTotal)} g charge is expected to give about ${fmtF(act.cast, 1)} g of metal of the target composition.`);
    if (allowance > 0) notes.push(`Charge weight = casting weight ${fmtG(W)} g + ${fmtG(allowance)} % allowance = ${fmtF(M, 3)} g.`);

    const recOut = {}; for (const [e, v] of Object.entries(rec)) recOut[e] = 100 * v;
    return {
      ok: true,
      base: { element: base.element, purity: base.purity, impurities: base.impurities, name: base.name },
      targets, recovery: recOut,
      casting_weight_g: W, allowance_pct: allowance, charge_weight_g: M, precision,
      ref_total_g: refTotal, actual_total_g: actTotal, same_as_ref: Math.abs(M - REF_MELT) < 1e-9,
      rows,
      totals: { per_kg: Number(psum([...refM.values()]).toFixed(6)), actual: Number(psum([...actM.values()]).toFixed(6)) },
      composition: compRows, expected_cast_g: act.cast, has_loss: hasLoss, breakdown, warnings, notes,
    };
  }

  /* ---------- suggestion ---------- */
  function elementsOf(add) {
    const els = new Set(Object.entries(add.composition).filter(([e, v]) => v > 0 && e !== OTHERS).map(([e]) => e));
    if (psum(Object.entries(add.composition).filter(([e]) => e !== add.balance).map(([, v]) => v)) < 100) els.add(add.balance);
    return els;
  }
  function supplyPct(add, el) {
    if (el === add.balance) return 100.0 - psum(Object.entries(add.composition).filter(([e]) => e !== add.balance).map(([, v]) => v));
    return get(add.composition, el, 0.0);
  }
  function candidates(baseEl, el, targets, library) {
    const byId = {}; for (const a of library) byId[a.id] = a;
    const allowed = new Set([...Object.keys(targets), baseEl]);
    const ordered = ((PREFERENCES[baseEl] || {})[el] || []).filter((i) => i in byId).map((i) => byId[i]);
    const rest = library.filter((a) => !ordered.includes(a) && supplyPct(a, el) > 0);
    const key = (a) => [(a.balance !== baseEl && a.balance !== el) ? 1 : 0, elementsOf(a).size, -supplyPct(a, el)];
    rest.sort((p, q) => { const a = key(p), b = key(q); for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1; return 0; });
    const out = [];
    for (const a of ordered.concat(rest)) {
      if (![...elementsOf(a)].every((e) => allowed.has(e))) continue;
      if (supplyPct(a, el) <= targets[el]) continue;
      out.push(a);
    }
    return out;
  }
  function suggest(baseEl, targetsIn, library, basePayload, extra) {
    const targets = {};
    for (const [e, v] of Object.entries(targetsIn || {})) { const f = Number(v); if (f > 0 && e !== baseEl) targets[e] = f; }
    const cands = {}; for (const e of Object.keys(targets)) cands[e] = candidates(baseEl, e, targets, library);
    const unavailable = Object.keys(cands).filter((e) => !cands[e].length);
    const idx = {}; for (const e of Object.keys(targets)) if (cands[e].length) idx[e] = 0;
    function pick() {
      const chosen = [], reason = {};
      for (const e of Object.keys(targets)) {
        if (!(e in idx)) continue;
        const a = cands[e][idx[e]];
        if (!chosen.includes(a)) chosen.push(a);
        reason[e] = { addition: a.name, id: a.id, why: REASONS[`${baseEl}|${e}`] || a.note || `${get(ELEMENTS, e, e)} supplied by ${a.name}.` };
      }
      return [chosen, reason];
    }
    let [chosen, reason] = pick();
    let feasible = true, message = "";
    if (basePayload !== undefined && basePayload !== null && chosen.length && !unavailable.length) {
      for (let iter = 0; iter < 20; iter++) {
        let res;
        try {
          res = calculate({ ...(extra || {}), base: basePayload, target: targets, additions: chosen.map((a) => ({ ...a, mode: "calc" })) });
        } catch (exc) {
          if (exc instanceof InputError) { feasible = false; message = exc.message; break; }
          throw exc;
        }
        if (res.ok) { feasible = true; break; }
        feasible = false; message = res.message || "";
        if (res.error_type !== "too_dilute") break;
        const nextRicher = (e) => {
          const cur = supplyPct(cands[e][idx[e]], e);
          for (let k = idx[e] + 1; k < cands[e].length; k++) if (supplyPct(cands[e][k], e) > cur) return k;
          return null;
        };
        const upg = {};
        for (const e of Object.keys(idx)) { const k = nextRicher(e); if (k !== null) upg[e] = k; }
        const keys = Object.keys(upg);
        if (!keys.length) break;
        let worst = keys[0];
        for (const e of keys) if (targets[e] / supplyPct(cands[e][idx[e]], e) > targets[worst] / supplyPct(cands[worst][idx[worst]], worst)) worst = e;
        idx[worst] = upg[worst];
        [chosen, reason] = pick();
      }
    }
    return { ok: !unavailable.length && feasible, selected: chosen.map((a) => a.id), reasons: reason, unavailable, message };
  }

  /* ---------- request handler (mirrors app.py endpoints) ---------- */
  const CUSTOM_KEY = "castcomp.custom_alloys";
  function loadCustom() { try { const d = JSON.parse(localStorage.getItem(CUSTOM_KEY) || "[]"); return Array.isArray(d) ? d : []; } catch (e) { return []; } }
  function saveCustom(items) { try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(items)); } catch (e) { throw new InputError("This browser does not allow saving custom alloys."); } }
  function fullLibrary() {
    const lib = JSON.parse(JSON.stringify(LIB));
    lib.additions = lib.additions.concat(loadCustom().map((c) => ({ ...c, group: "custom" })));
    return lib;
  }
  function handle(path, body) {
    body = body === undefined || body === null ? {} : JSON.parse(JSON.stringify(body));   // same as sending JSON to the server
    try {
      if (path === "/api/library") return fullLibrary();
      if (path === "/api/calculate") return calculate(body);
      if (path === "/api/suggest") {
        const base = body.base || {};
        return suggest(base.element, body.target || {}, fullLibrary().additions, base, { recovery: body.recovery || {} });
      }
      if (path === "/api/custom/save") {
        const item = body.item || {};
        parseAdditions([{ ...item, mode: "calc" }]);
        const name = String(item.name || "").trim();
        if (!name) throw new InputError("Give the master alloy a name.");
        let items = loadCustom();
        let cid = item.id;
        if (!cid || !String(cid).startsWith("custom-")) {
          const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "alloy";
          const existing = new Set(items.map((c) => c.id).concat(LIB.additions.map((a) => a.id)));
          cid = `custom-${slug}`; let n = 2;
          while (existing.has(cid)) { cid = `custom-${slug}-${n}`; n += 1; }
        }
        const compOut = {};
        for (const [k, v] of Object.entries(item.composition || {})) if (Number(v) > 0) compOut[k] = Number(v);
        const clean = { id: cid, name, balance: item.balance, composition: compOut, note: String(item.note || "Custom master alloy"), group: "custom" };
        items = items.filter((c) => c.id !== cid).concat([clean]);
        saveCustom(items);
        return { ok: true, item: clean };
      }
      if (path === "/api/custom/delete") {
        saveCustom(loadCustom().filter((c) => c.id !== body.id));
        return { ok: true };
      }
      return { error: "Unknown endpoint" };
    } catch (exc) {
      if (exc instanceof InputError) return { ok: false, error_type: "input", message: exc.message };
      return { ok: false, error_type: "server", message: `Unexpected error: ${exc.message}` };
    }
  }

  global.CastEngine = { handle, calculate, suggest, InputError, _internals: { roundStep, fmtG, psum } };
})(typeof window !== "undefined" ? window : globalThis);
