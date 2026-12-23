// ============================================================================
// 2. INDIA HISTORIC HAZARD CHRONICLES DATABASE
// ============================================================================

const INDIA_HAZARD_HISTORY = {
  delhi: {
    city: "Delhi NCR (Yamuna Basin)",
    vulnerability: "High Floodplain Inundation & Seismic Zone IV",
    center: [28.6650, 77.2350],
    scenarioKey: "delhi_yamuna",
    events: [
      {
        year: "July 2023 (Recent Hazard)",
        title: "All-Time Record Yamuna River Overtopping (208.66m)",
        severity: "CRITICAL",
        desc: "Yamuna breached the 45-year-old record of 207.49m, inundating the Ring Road, Red Fort outer moat, Monastery Market, and ITO barrage. Over 27,000 residents evacuated.",
        impact: "Severe infrastructure stoppage, water supply plant shutdowns at Wazirabad & Chandrawal."
      },
      {
        year: "2020 - 2021",
        title: "Delhi-NCR Repeated Low-Magnitude Seismic Swarms",
        severity: "MAJOR",
        desc: "Over 20 shallow earthquakes (M2.0 to M4.5) recorded along the Mahendragarh-Dehradun subsurface fault line, highlighting structural vulnerability.",
        impact: "Triggered municipal structural safety audits across East & North Delhi high-density wards."
      },
      {
        year: "September 1978 (Historic Catastrophe)",
        title: "Historic Yamuna Mega Deluge",
        severity: "CRITICAL",
        desc: "Catastrophic flood discharging 7 lakh cusecs from Tajewala, inundating 43,000 hectares and displacing 10 lakh citizens across Model Town and Jahangirpuri.",
        impact: "Prompted construction of the modern Yamuna protective embankments."
      }
    ]
  },

  uttarakhand: {
    city: "Uttarakhand (Garhwal & Chamoli Valleys)",
    vulnerability: "Extreme Flash Flood, Cloudburst & Seismic Zone V",
    center: [30.3165, 78.0322],
    scenarioKey: "flash_flood",
    events: [
      {
        year: "February 2021 (Recent Disaster)",
        title: "Chamoli Glacier Rock-Ice Avalanche & Flash Flood",
        severity: "CRITICAL",
        desc: "Nanda Devi glacier collapse generated a high-velocity debris surge down the Rishiganga and Dhauliganga rivers, destroying the Tapovan hydel tunnel.",
        impact: "204 casualties, destruction of two hydroelectric power dams."
      },
      {
        year: "June 2013 (Historic Catastrophe)",
        title: "Kedarnath Himalayan Cloudburst Deluge",
        severity: "CRITICAL",
        desc: "Multi-day torrential rainfall caused the Chorabari glacial lake breach, sending an unstoppable torrent of water, boulders, and silt across the Mandakini valley.",
        impact: "Over 5,700 confirmed deceased, extensive destruction of mountain habitation networks."
      }
    ]
  },

  wayanad: {
    city: "Wayanad (Western Ghats Belt, Kerala)",
    vulnerability: "Extreme Mountain Slope Shearing & Debris Flow",
    center: [11.5580, 76.1280],
    scenarioKey: "landslide",
    events: [
      {
        year: "July 2024 (Recent Catastrophe)",
        title: "Chooralmala-Mundakkai Mega Landslides",
        severity: "CRITICAL",
        desc: "380mm cloudburst within 24 hours triggered simultaneous massive slope shearing, burying entire tea estate townships and hamlets under 20-foot mud deposits.",
        impact: "Over 400 fatalities, entire habitations wiped out, prompting urgent Carrying Capacity relocation."
      },
      {
        year: "August 2018 (Statewide Disaster)",
        title: "Great Kerala Mega Inundation",
        severity: "CRITICAL",
        desc: "All major reservoirs reached 100% carrying capacity simultaneously, necessitating gate openings that inundated 14 districts and displaced over 1.4 million people.",
        impact: "Economic loss exceeding ₹31,000 Crores; catalyzed modern AI flood monitoring."
      }
    ]
  },

  odisha: {
    city: "Odisha Coastal Belt (Puri & Paradip)",
    vulnerability: "Extreme Tropical Cyclone & Coastal Storm Surge",
    center: [19.8135, 85.8312],
    scenarioKey: "cyclone",
    events: [
      {
        year: "May 2019 (Recent Disaster)",
        title: "Extremely Severe Cyclonic Storm Fani (215 km/h)",
        severity: "CRITICAL",
        desc: "Category 5 equivalent cyclone made landfall near Puri with 5-meter tidal surge and ferocious gale winds, snapping telecom towers and uprooting trees.",
        impact: "World-record 1.2 million citizens relocated within 24 hours to multi-purpose cyclone shelters."
      },
      {
        year: "October 1999 (Historic Catastrophe)",
        title: "1999 Odisha Super Cyclone (Category 5)",
        severity: "CRITICAL",
        desc: "260 km/h windstorm and 7-meter storm surge submerged coastal plains up to 20 km inland for over 36 hours.",
        impact: "10,000+ casualties; led to the establishment of the National Disaster Management Authority (NDMA)."
      }
    ]
  },

  mumbai: {
    city: "Mumbai Metropolitan Coast (Maharashtra)",
    vulnerability: "Urban Drainage Collapse & Tidal Surge Inundation",
    center: [19.0600, 72.8650],
    scenarioKey: "urban_flood",
    events: [
      {
        year: "July 2023 (Recent Event)",
        title: "Simultaneous High Tide Lock & 280mm Urban Inundation",
        severity: "MAJOR",
        desc: "High tide gates closed while heavy precipitation overtopped the Mithi river basin, halting suburban local trains and submerging Kurla & Sion lowlands.",
        impact: "Thousands stranded in transit; automated shelter redirection initiated."
      },
      {
        year: "July 2005 (Historic Catastrophe)",
        title: "Great Mumbai 944mm 24-Hour Cloudburst",
        severity: "CRITICAL",
        desc: "Unprecedented 944mm rainfall within 24 hours completely overwhelmed storm water drainage, causing widespread urban flash flooding.",
        impact: "Over 1,000 fatalities, total city lockdown for 48 hours."
      }
    ]
  },

  joshimath: {
    city: "Joshimath (Chamoli District, Uttarakhand)",
    vulnerability: "High-Altitude Geological Land Subsidence",
    center: [30.5564, 79.5658],
    scenarioKey: "flash_flood",
    events: [
      {
        year: "January 2023 (Recent Crisis)",
        title: "Rapid Land Subsidence & Structural Fissuring",
        severity: "CRITICAL",
        desc: "Over 860 residential buildings and hotels developed wide tectonic cracks due to underground aquifer seepage and moraine soil destabilization.",
        impact: "Over 4,000 residents declared Red Zone evacuees and relocated to safe highland shelters."
      }
    ]
  },

  assam: {
    city: "Assam (Brahmaputra Basin)",
    vulnerability: "Recurrent Annual Riverine Deluge & Erosion",
    center: [26.2006, 92.9376],
    scenarioKey: "flash_flood",
    events: [
      {
        year: "July 2024 (Recent Flood)",
        title: "Brahmaputra Basin 28-District Inundation",
        severity: "CRITICAL",
        desc: "Brahmaputra and 9 tributaries flowed above danger levels, submerging Kaziranga National Park and displacing over 2.4 million people.",
        impact: "Extensive crop loss, over 600 relief camps activated."
      }
    ]
  },

  himachal: {
    city: "Himachal Pradesh (Beas & Kullu Valleys)",
    vulnerability: "Mountain Flash Floods & Highway Landslides",
    center: [31.9579, 77.1095],
    scenarioKey: "flash_flood",
    events: [
      {
        year: "July - August 2023 (Recent Disaster)",
        title: "Monsoon Cloudbursts & Beas River Torrent",
        severity: "CRITICAL",
        desc: "Record monsoon precipitation washed away national highway bridges, buildings, and market squares in Manali, Mandi, and Kullu.",
        impact: "Over 400 lives lost, loss exceeding ₹12,000 Crores."
      }
    ]
  }
};
