/**
 * SURAKSHA SATHAN (सुरक्षा स्थान) - SIH EDITION
 * Featuring 'VAJRA' - Interactive AI Humanoid Disaster Defense Assistant
 */

// ============================================================================
// 1. DATA REPOSITORY: MULTI-HAZARD SCENARIOS & SPATIAL GEOMETRIES
// ============================================================================

const HAZARD_SCENARIOS = {
  flash_flood: {
    id: "flash_flood",
    name: "Severe Flash Flood & Torrential Cloudburst Surge",
    sector: "Garhwal Valley & Alaknanda Basin, Uttarakhand",
    center: [30.3165, 78.0322],
    zoom: 12,
    isolationDays: 4,
    disasterType: "Torrential Cloudburst Inundation & Flash Flood Peak",
    description: "Cloudburst in upper catchment triggered rapid 8-meter surge along river corridor. High silt and debris threat.",
    zones: [
      {
        name: "Red Zone (Lowland Inundation Basin)",
        type: "RED",
        probability: 100,
        color: "#ef4444",
        coords: [
          [30.3350, 78.0100],
          [30.3420, 78.0380],
          [30.3200, 78.0550],
          [30.2980, 78.0320],
          [30.3050, 78.0050]
        ]
      },
      {
        name: "Orange Zone (Active Tributary Buffer)",
        type: "ORANGE",
        probability: 85,
        color: "#f97316",
        coords: [
          [30.3550, 77.9900],
          [30.3650, 78.0650],
          [30.3100, 78.0850],
          [30.2780, 78.0400],
          [30.2850, 77.9850]
        ]
      },
      {
        name: "Yellow Zone (Hillside Runoff & Saturated Slopes)",
        type: "YELLOW",
        probability: 60,
        color: "#eab308",
        coords: [
          [30.3750, 77.9650],
          [30.3880, 78.0950],
          [30.2950, 78.1150],
          [30.2550, 78.0450],
          [30.2650, 77.9600]
        ]
      }
    ],
    shelters: [
      {
        id: "shelter_1",
        name: "Garhwal Higher Ridge Relief Sanctuary",
        coords: [30.3650, 78.0750],
        elevation: "1,850m ASL (Reinforced Concrete)",
        totalCapacity: 1200,
        occupiedCapacity: 350,
        waterStockLiters: 18000,
        foodRationDays: 7,
        medicalBeds: 60,
        powerBackup: "Dual 150kVA Gensets + Solar Array",
        contact: "+91 135 274-8891"
      },
      {
        id: "shelter_2",
        name: "Tehri Elevated Community Fortress",
        coords: [30.2750, 78.1020],
        elevation: "1,920m ASL",
        totalCapacity: 2500,
        occupiedCapacity: 1980,
        waterStockLiters: 32000,
        foodRationDays: 10,
        medicalBeds: 120,
        powerBackup: "Grid Substation + 300kVA Genset",
        contact: "+91 135 274-9920"
      },
      {
        id: "shelter_3",
        name: "Chamoli Highland Sports Complex Haven",
        coords: [30.3800, 77.9800],
        elevation: "2,040m ASL",
        totalCapacity: 3000,
        occupiedCapacity: 650,
        waterStockLiters: 45000,
        foodRationDays: 12,
        medicalBeds: 180,
        powerBackup: "Dedicated Hydro-Turbine Feeder",
        contact: "+91 135 274-3311"
      }
    ],
    habitations: [
      {
        id: "hab_1",
        name: "Alaknanda Riverside Settlement",
        coords: [30.3210, 78.0280],
        population: 850,
        elderlyCount: 140,
        childrenCount: 210,
        vulnerability: "CRITICAL",
        zone: "RED",
        status: "Pending Evacuation"
      },
      {
        id: "hab_2",
        name: "Dharasu Lowland Hamlet",
        coords: [30.3110, 78.0410],
        population: 620,
        elderlyCount: 95,
        childrenCount: 160,
        vulnerability: "CRITICAL",
        zone: "RED",
        status: "Pending Evacuation"
      },
      {
        id: "hab_3",
        name: "Devprayag Valley Colony",
        coords: [30.3390, 78.0220],
        population: 1100,
        elderlyCount: 180,
        childrenCount: 290,
        vulnerability: "CRITICAL",
        zone: "RED",
        status: "Pending Evacuation"
      },
      {
        id: "hab_4",
        name: "Rudra Terraced Slopes",
        coords: [30.3510, 78.0520],
        population: 480,
        elderlyCount: 60,
        childrenCount: 110,
        vulnerability: "HIGH",
        zone: "ORANGE",
        status: "Advisory Standby"
      },
      {
        id: "hab_5",
        name: "Koti High Village",
        coords: [30.3680, 78.0820],
        population: 340,
        elderlyCount: 40,
        childrenCount: 75,
        vulnerability: "SAFE",
        zone: "GREEN",
        status: "Relocated / Secure"
      }
    ]
  },

  cyclone: {
    id: "cyclone",
    name: "Category 5 Coastal Super Cyclone & Storm Surge",
    sector: "Puri Coastal Inundation Belt, Odisha",
    center: [19.8135, 85.8312],
    zoom: 12,
    isolationDays: 3,
    disasterType: "240 km/h Gale Wind & 5-Meter Coastal Surge",
    description: "Severe cyclonic vortex making landfall. 5-meter tidal surge breach predicted across coastal habitation strip.",
    zones: [
      {
        name: "Red Zone (0-4 km Coastal Surge Breach)",
        type: "RED",
        probability: 100,
        color: "#ef4444",
        coords: [
          [19.8300, 85.8050],
          [19.8450, 85.8500],
          [19.7950, 85.8750],
          [19.7800, 85.8200]
        ]
      },
      {
        name: "Orange Zone (4-10 km Gale Destruction Corridor)",
        type: "ORANGE",
        probability: 88,
        color: "#f97316",
        coords: [
          [19.8600, 85.7800],
          [19.8800, 85.8800],
          [19.7750, 85.9100],
          [19.7550, 85.7950]
        ]
      },
      {
        name: "Yellow Zone (Peripheral Inundation Sector)",
        type: "YELLOW",
        probability: 55,
        color: "#eab308",
        coords: [
          [19.8950, 85.7500],
          [19.9150, 85.9150],
          [19.7500, 85.9450],
          [19.7250, 85.7600]
        ]
      }
    ],
    shelters: [
      {
        id: "shelter_c1",
        name: "Puri Multi-Purpose Cyclone Sanctuary #1",
        coords: [19.8750, 85.8650],
        elevation: "24m ASL (Reinforced Concrete)",
        totalCapacity: 3500,
        occupiedCapacity: 1200,
        waterStockLiters: 50000,
        foodRationDays: 8,
        medicalBeds: 150,
        powerBackup: "Triple Heavy Genset System",
        contact: "+91 6752 222-100"
      },
      {
        id: "shelter_c2",
        name: "Gop Inland High School Haven",
        coords: [19.8850, 85.7950],
        elevation: "28m ASL (Elevated Plinth)",
        totalCapacity: 2200,
        occupiedCapacity: 800,
        waterStockLiters: 28000,
        foodRationDays: 6,
        medicalBeds: 90,
        powerBackup: "Solar + Diesel Hybrid",
        contact: "+91 6752 223-455"
      }
    ],
    habitations: [
      {
        id: "hab_c1",
        name: "Puri Beach Fishermen Colony",
        coords: [19.8050, 85.8350],
        population: 1450,
        elderlyCount: 230,
        childrenCount: 380,
        vulnerability: "CRITICAL",
        zone: "RED",
        status: "Pending Evacuation"
      }
    ]
  },

  delhi_yamuna: {
    id: "delhi_yamuna",
    name: "Delhi Yamuna Basin Overtopping & Urban Inundation",
    sector: "National Capital Region (ITO, Kashmere Gate & Yamuna Floodplain)",
    center: [28.6650, 77.2350],
    zoom: 12,
    isolationDays: 3,
    disasterType: "208.66m Yamuna Peak Overtopping & Drainage Backflow",
    description: "Hathnikund barrage 3.5 lakh cusecs discharge caused unprecedented Yamuna flooding across Ring Road and low-lying wards.",
    zones: [
      {
        name: "Red Zone (Yamuna Floodplain & Ring Road Inundation)",
        type: "RED",
        probability: 100,
        color: "#ef4444",
        coords: [
          [28.6900, 77.2250],
          [28.6950, 77.2550],
          [28.6400, 77.2650],
          [28.6350, 77.2350]
        ]
      },
      {
        name: "Orange Zone (Lowland Transit & Secondary Buffer)",
        type: "ORANGE",
        probability: 80,
        color: "#f97316",
        coords: [
          [28.7100, 77.2100],
          [28.7150, 77.2750],
          [28.6200, 77.2850],
          [28.6150, 77.2200]
        ]
      },
      {
        name: "Yellow Zone (Advisory Urban Drainage Sector)",
        type: "YELLOW",
        probability: 55,
        color: "#eab308",
        coords: [
          [28.7300, 77.1900],
          [28.7350, 77.2950],
          [28.6000, 77.3050],
          [28.5950, 77.2000]
        ]
      }
    ],
    shelters: [
      {
        id: "shelter_d1",
        name: "Indira Gandhi Indoor Stadium Safe Complex",
        coords: [28.6300, 77.2480],
        elevation: "Reinforced Concrete Podium",
        totalCapacity: 5000,
        occupiedCapacity: 1400,
        waterStockLiters: 80000,
        foodRationDays: 8,
        medicalBeds: 250,
        powerBackup: "Grid Feeder + Dual 500kVA Gensets",
        contact: "+91 11 2337-0000"
      },
      {
        id: "shelter_d2",
        name: "Civil Lines High Ridge Relief Center",
        coords: [28.6800, 77.2180],
        elevation: "Natural Ridge High Ground (+25m)",
        totalCapacity: 3500,
        occupiedCapacity: 950,
        waterStockLiters: 45000,
        foodRationDays: 6,
        medicalBeds: 160,
        powerBackup: "Solar + Dedicated Microgrid",
        contact: "+91 11 2395-8811"
      }
    ],
    habitations: [
      {
        id: "hab_d1",
        name: "Monastery Market / Yamuna Bazar Lowlands",
        coords: [28.6670, 77.2340],
        population: 1800,
        elderlyCount: 260,
        childrenCount: 410,
        vulnerability: "CRITICAL",
        zone: "RED",
        status: "Pending Evacuation"
      }
    ]
  },

  landslide: {
    id: "landslide",
    name: "Western Ghats Mountain Landslide & Debris Flow",
    sector: "Wayanad Highland Belt, Kerala",
    center: [11.5580, 76.1280],
    zoom: 12,
    isolationDays: 5,
    disasterType: "Steep Escarpment Failure & Massive Debris Avalanche",
    description: "Continuous 380mm rainfall triggered sudden slope shearing and mud debris path down tea estate valley.",
    zones: [
      {
        name: "Red Zone (Direct Debris Trajectory)",
        type: "RED",
        probability: 100,
        color: "#ef4444",
        coords: [
          [11.5750, 76.1100],
          [11.5850, 76.1450],
          [11.5450, 76.1550],
          [11.5350, 76.1200]
        ]
      },
      {
        name: "Orange Zone (Active Shear & Creep Slopes)",
        type: "ORANGE",
        probability: 80,
        color: "#f97316",
        coords: [
          [11.5950, 76.0950],
          [11.6050, 76.1650],
          [11.5300, 76.1750],
          [11.5180, 76.1050]
        ]
      },
      {
        name: "Yellow Zone (Peripheral Surface Runoff)",
        type: "YELLOW",
        probability: 52,
        color: "#eab308",
        coords: [
          [11.6150, 76.0750],
          [11.6250, 76.1850],
          [11.5100, 76.1950],
          [11.4980, 76.0850]
        ]
      }
    ],
    shelters: [
      {
        id: "shelter_l1",
        name: "Meppadi Valley Central Relief Sanctuary",
        coords: [11.5500, 76.1850],
        elevation: "Bedrock Plateau Stable Ground",
        totalCapacity: 2000,
        occupiedCapacity: 750,
        waterStockLiters: 30000,
        foodRationDays: 9,
        medicalBeds: 100,
        powerBackup: "Microgrid + Generator",
        contact: "+91 4936 280-440"
      }
    ],
    habitations: [
      {
        id: "hab_l1",
        name: "Chooralmala Tea Estate Ward",
        coords: [11.5620, 76.1310],
        population: 920,
        elderlyCount: 160,
        childrenCount: 240,
        vulnerability: "CRITICAL",
        zone: "RED",
        status: "Pending Evacuation"
      }
    ]
  },

  urban_flood: {
    id: "urban_flood",
    name: "Metropolitan Drainage Collapse & Tidal Surge",
    sector: "Mumbai Coastal Basin & Mithi River Basin",
    center: [19.0600, 72.8650],
    zoom: 12,
    isolationDays: 2,
    disasterType: "4.8m High Tide + 280mm Cloudburst Inundation",
    description: "Simultaneous high tide lock and cloudburst overtopping storm drains and river banks.",
    zones: [
      {
        name: "Red Zone (Lowland Inundation Belt)",
        type: "RED",
        probability: 100,
        color: "#ef4444",
        coords: [
          [19.0750, 72.8500],
          [19.0850, 72.8800],
          [19.0450, 72.8900],
          [19.0350, 72.8600]
        ]
      }
    ],
    shelters: [
      {
        id: "shelter_u1",
        name: "BKC Elevated Civic & Exhibition Haven",
        coords: [19.0650, 72.8380],
        elevation: "Raised Concrete Podium (+15m)",
        totalCapacity: 5000,
        occupiedCapacity: 2200,
        waterStockLiters: 80000,
        foodRationDays: 6,
        medicalBeds: 250,
        powerBackup: "Dedicated Substation + Solar",
        contact: "+91 22 2659-0000"
      }
    ],
    habitations: [
      {
        id: "hab_u1",
        name: "Mithi Riverfront Lowland Ward",
        coords: [19.0620, 72.8680],
        population: 2100,
        elderlyCount: 310,
        childrenCount: 520,
        vulnerability: "CRITICAL",
        zone: "RED",
        status: "Pending Evacuation"
      }
    ]
  },

  gas_leak: {
    id: "gas_leak",
    name: "Industrial Chemical Toxic Plume Dispersion",
    sector: "Industrial Corridor & Downwind Habitations",
    center: [23.2599, 77.4126],
    zoom: 12,
    isolationDays: 2,
    disasterType: "Lethal Toxic Vapor Dispersion (Methyl / Chlorine Plume)",
    description: "Catastrophic tank rupture. High-density toxic cloud dispersing south-southeast with 18 km/h wind vector.",
    zones: [
      {
        name: "Red Zone (Lethal Immediate Danger Area)",
        type: "RED",
        probability: 100,
        color: "#ef4444",
        coords: [
          [23.2800, 77.4000],
          [23.2750, 77.4350],
          [23.2400, 77.4450],
          [23.2350, 77.4100]
        ]
      }
    ],
    shelters: [
      {
        id: "shelter_g1",
        name: "Upwind Neutralization & Civic Haven #1",
        coords: [23.2950, 77.3750],
        elevation: "Upwind Cross-Air Barrier Station",
        totalCapacity: 3000,
        occupiedCapacity: 850,
        waterStockLiters: 40000,
        foodRationDays: 5,
        medicalBeds: 200,
        powerBackup: "Pressurized Clean-Air Filtration + Genset",
        contact: "+91 755 254-0011"
      }
    ],
    habitations: [
      {
        id: "hab_g1",
        name: "Plant Perimeter Colony",
        coords: [23.2620, 77.4180],
        population: 1300,
        elderlyCount: 190,
        childrenCount: 320,
        vulnerability: "CRITICAL",
        zone: "RED",
        status: "Pending Evacuation"
      }
    ]
  }
};
