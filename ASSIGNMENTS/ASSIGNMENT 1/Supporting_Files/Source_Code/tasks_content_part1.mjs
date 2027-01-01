// tasks_content_part1.mjs — Tasks 1 to 6 for ITA0302 Assignment 1 (Hitesh C, 192524005)
export const TASKS_PART1 = [
  {
    id: "Task01",
    num: 1,
    marks: 5,
    title: "TASK 1 – FORMULATE THREE MULTI-LAYER COVERAGE SOLUTIONS",
    subtitle: "Multi-Layer Cellular Architectures for International Airport & 24 km Expressway Corridor",
    images: [
      {
        file: "fig_arch_task1.png",
        caption: "Figure 1.1: Labelled Multi-Layer Cellular Architectures (S1, S2, S3) Showing MS/UE, RAN, Switching/Core, Gateways & PLMN Boundary"
      }
    ],
    sections: [
      {
        heading: "1.1 Architectural Differentiation Across Candidate Solutions",
        paragraphs: [
          "To serve the 40 km² airport-and-expressway planning area (a 24 km access expressway with a 2.5 km cut-and-cover tunnel at up to 120 km/h, domestic and international terminals handling 35 flights/hour, cargo zone, apron, and fire-and-rescue station) across 5,000 to 100,000 concurrent users, three architecturally distinct multi-layer cellular solutions are formulated. They differ fundamentally in where RF signals are generated, where baseband/controller intelligence sits, and where core switching/gateway elements are placed—not merely in transmit power or antenna tilt."
        ],
        table: {
          headers: ["Architectural Dimension", "Solution 1 (S1): Roadside Macro + Indoor DAS + City Core", "Solution 2 (S2): Centralised RAN (C-RAN) + Airport BBU Hub", "Solution 3 (S3): Neutral-Host Small Cells + Local Core + Macro Overlay"],
          rows: [
            ["Where RF is Generated", "High-power macro eNodeB/BTS radios at roadside towers; centralized terminal BTS/eNodeB hotel feeding passive/active indoor DAS antennas; tunnel portal leaky-feeder repeater.", "Lightweight fibre-fed Remote Radio Heads (RRHs) distributed along road poles, tunnel ceiling (every 600 m), apron masts, and terminal ceilings.", "48 low-power neutral-host indoor small cells (pico/femto eNodeB/gNB) inside terminals + 24 roadside macro sectors + 4 tunnel micro-RRHs + 4 apron/cargo microcells."],
            ["Baseband / Controller Location", "Distributed BBU / BSC at each roadside tower + dedicated DAS baseband hotel in terminal basement (4 RF sectors across 30 DAS remote antennas).", "Centralised BBU Pool (vBSC/vRNC/eNodeB-BBU) inside 1 Airport Central BBU Hub connected to 52 RRHs via 4x10 Gbps CPRI/eCPRI optical rings.", "Distributed small-cell baseband inside each ceiling pico-unit aggregated via Ethernet to a Small-Cell Security Gateway (SeGW/HeNB-GW) + roadside macro eNodeBs."],
            ["Switching & Core Placement", "Regional City Core (30 km away): MSC/VLR, HLR/HSS, AuC, EIR, MME, SGW/PGW reached over microwave/metro fibre backhaul.", "Regional City Core (30 km away): MSC/VLR, HLR/HSS, AuC, EIR, MME, SGW/PGW reached over redundant DWDM metro fibre.", "On-Premise Local Core Node inside Airport Data Centre (Local MSC/VLR, MME/AMF, Local UPF/PGW-U breakout, HSS/VLR proxy cache) + IPX/PSTN peering to City Core."],
            ["Access Method & Carriers", "FDMA/TDMA (GSM 900/1800) voice anchor + OFDMA/SC-FDMA (LTE Band 3 1800 MHz, 2x10 MHz indoor / 10 MHz road).", "OFDMA (DL) / SC-FDMA (UL) across LTE Band 3 (1800 MHz, 20 MHz), Band 1 (2100 MHz, 20 MHz) & Band 40 TDD (2300 MHz, 20 MHz indoor/apron).", "OFDMA/SC-FDMA (LTE Band 8 900 MHz + Band 3 1800 MHz expressway macro) + TDD Band 40/n78 (2300/3500 MHz, 20+20 MHz) neutral-host indoor small cells."],
            ["Frequency Reuse Pattern (N)", "Expressway Macro: N = 4 (3-sector => 4x3 = 12 reuse). Indoor DAS: N = 1 simulcast per sector zone (4 isolated RF zones).", "Expressway C-RAN: N = 3 with Fractional Frequency Reuse (FFR) & CoMP/eICIC. Indoor RRH: N = 1 dynamic coordinated scheduling.", "Expressway Macro: N = 3 (3-sector). Indoor Small Cells: N = 4 (wall/floor isolated across gate clusters to suppress CCI)."]
          ]
        }
      },
      {
        heading: "1.2 Zone-by-Zone Coverage Strategy",
        bullets: [
          { prefix: "24 km Expressway (120 km/h): ", text: "S1 deploys 8 three-sector macro towers (3 km spacing, R = 1.6 km) with 120° high-gain directional antennas tilted along the highway. S2 deploys 10 three-sector RRH poles (2.4 km spacing, R = 1.2 km) tied to the central BBU hub so inter-pole handovers stay intra-BBU. S3 uses an 8-site Band 8/3 macro overlay (R = 1.6 km) optimized for high-speed mobility without small-cell ping-pong." },
          { prefix: "2.5 km Cut-and-Cover Tunnel: ", text: "S1 uses a radiating (leaky) coaxial feeder cable anchored to a portal BTS/eNodeB sector with bi-directional amplifiers (BDAs) every 500 m. S2 places 4 dual-polarised optical RRHs inside the tunnel (every 600 m) fed directly by dark fibre from the Airport BBU Hub. S3 deploys 4 tunnel micro-RRHs linked to the macro baseband overlay so tunnel users share the highway macro tracking area." },
          { prefix: "Check-in Halls & Boarding Gates (22 dB Glass/Concrete Loss): ", text: "S1 routes RF over optical DAS from the basement BTS hotel to 30 ceiling omni antennas split into 4 RF sector zones (bypassing the 22 dB facade loss). S2 mounts 12 indoor RRHs directly at check-in and gate piers, providing 3x more independent baseband cells than S1. S3 deploys 48 multi-operator neutral-host small cells (each covering R = 65 m at a gate island or check-in cluster) for massive spatial reuse." },
          { prefix: "Apron, Cargo Zone & Fire-and-Rescue Station: ", text: "S1 covers apron/cargo via 2 airport perimeter macro sites (6 sectors) with dedicated priority QoS on the fire-and-rescue sector. S2 uses 6 high-mast RRHs (4 apron/cargo, 2 fire-rescue/runway perimeter) managed by the BBU hub. S3 installs 4 ruggedised outdoor micro-cells with dedicated emergency ARP-1 pre-emption directly anchored to the local airport core node." }
        ]
      },
      {
        heading: "1.3 Justification for Carrying All Three Solutions Forward",
        paragraphs: [
          "All three architectures merit quantitative evaluation because they represent genuinely distinct capital-cost vs. scalability trade-offs: S1 minimizes base-station hardware and fibre trenches (lowest initial CAPEX) and is standard in regional deployments; S2 centralizes baseband compute to eliminate inter-site handover penalties at 120 km/h and suppress co-channel interference via CoMP; and S3 pushes capacity and core switching to the airport edge, eliminating WAN backhaul bottlenecks for local CCTV, payments, and mass roamer authentication."
        ]
      }
    ]
  },
  {
    id: "Task02",
    num: 2,
    marks: 2,
    title: "TASK 2 – PINPOINT THE CAPACITY-LIMITING ELEMENT",
    subtitle: "First-to-Saturate Bottlenecks Under 400-Passenger Arrival Bursts & Holiday Scaling",
    sections: [
      {
        heading: "2.1 Primary Capacity-Limiting Element per Solution",
        table: {
          headers: ["Solution", "First Element to Saturate", "Cause-and-Effect Mechanism"],
          rows: [
            ["S1 (Macro + Indoor DAS)", "Indoor DAS Baseband Sector Pool & PRACH Contention Buffer (shared across 30 antennas in 4 zones)", "Because passive/active DAS simulcasts the same baseband sector across an entire hall or gate concourse, all users in that concourse contend on one cell's 64 PRACH preambles and 96 traffic channel equivalents (TCE)."],
            ["S2 (C-RAN BBU Hub + RRH)", "CPRI/eCPRI Fibre Fronthaul Rings (40 Gbps aggregate) & Central BBU Control-Plane DSP", "CPRI carries raw oversampled I/Q waveforms (~16x user bit rate). Under simultaneous peak gates + 24 HD CCTV uplinks (96 Mbps) + massive RRC connection setups, fronthaul frames and central BBU RRC queues saturate before outdoor RRH RF power."],
            ["S3 (Neutral Small Cells + Local Core)", "Local Airport MME/VLR + Home-PLMN IPX/S6a Signalling Processor (Authentication & Location Update Queue)", "With 48 indoor small cells, air-interface RF/PRACH capacity is abundant (1,600 preambles/s across gates). However, simultaneous inbound roamer Attach/Auth vectors must traverse the local MME/VLR and S6a/MAP link to foreign HPLMNs, saturating the control-plane registration queue first."]
          ]
        }
      },
      {
        heading: "2.2 Behaviour During 400-Passenger Arrival Burst & 5,000 -> 100,000 Growth",
        paragraphs: [
          "When one wide-body aircraft lands and 400 passengers (70% international roamers) switch phones off airplane mode within 30 s at one boarding gate, they generate 18.7 RACH attempts/s and ~112 control-plane Attach/Auth/Location-Update messages/s:",
          "1. Under S1, all 400 passengers hit a single DAS baseband sector simultaneously. Our Task 8 simulation (TC2) records 18.81% RACH collision probability and 1,535.0 ms registration queue delay even for 1 flight; at 3 simultaneous arrivals (1,200 roamers), RACH collision spikes to 46.47% and 60-second attach success drops to 55.61%.",
          "2. Under S2, the gate cluster spans 3 RRHs (RACH collision stays low at 4.52% for 1 flight, 12.97% for 3 flights), but all baseband signalling converges on the BBU hub and traverses the 30 km WAN link to the city core MME/VLR—driving registration delay from 371.1 ms (1 flight) to 1,527.0 ms (3 flights) and saturating the 40 Gbps fronthaul above 50,000 concurrent users.",
          "3. Under S3, 8 small cells share the gate concourse (RACH collision only 1.04% for 1 flight, 3.08% for 3 flights) and local core MME/VLR handles local context fast (80.3 ms for 1 flight, 236.2 ms for 3 flights), maintaining 97.85% attach success within 60 s. Across 5,000 -> 20,000 -> 50,000 -> 100,000 users, S1's DAS sector pool saturates first at ~20,000 users (0.86% -> 39.77% blocking at 50k), S2's C-RAN fronthaul/BBU saturates around ~50,000 users (25.55% blocking), while S3 stays below 2% blocking through 50,000 users (1.73% calculated / 1.15% simulated) before reaching cell exhaustion between 65,000 and 100,000 users."
        ]
      }
    ]
  },
  {
    id: "Task03",
    num: 3,
    marks: 6,
    title: "TASK 3 – QUANTIFY LOAD, CHANNELS AND LINK BUDGET",
    subtitle: "Common Assumptions, Erlang-B Sizing, Frequency Reuse SIR, Link Budgets & Resource Totals",
    sections: [
      {
        heading: "3.1 Shared Assumptions (Applied Equally to S1, S2, and S3)",
        bullets: [
          { prefix: "User Growth Tiers: ", text: "U = 5,000 -> 20,000 -> 50,000 -> 100,000 concurrent users across the 40 km² planning area (75% inside Airport Complex, 25% on 24 km Expressway + 2.5 km Tunnel)." },
          { prefix: "Voice Traffic Model: ", text: "Calls per user per busy hour lambda_v = 1.20 BHCA; mean holding time H_v = 120 s (1/30 hr) => A_v = 0.040 Erlangs/user. Grade of Service (GoS) target P_b <= 2.0%." },
          { prefix: "Emergency Class (Separate Priority Class): ", text: "lambda_e = 0.015 BHCA/user; H_e = 240 s (1/15 hr) => A_e = 0.0010 Erlangs/user. GoS target P_b <= 0.1% via dedicated emergency guard channels & ARP-1 pre-emption." },
          { prefix: "Data, CCTV & IoT Share: ", text: "75% of human users active on packet data (mean 250 kbps DL / 100 kbps UL per concurrent user, 25% simultaneous transmission concurrency); 15% of devices are IoT baggage tags (telemetry only); plus 24 terminal HD CCTV live upload streams @ 4 Mbps each = 96 Mbps continuous UL." },
          { prefix: "Roamer & Penetration Assumptions: ", text: "35% average inbound international roamer share (70% at international arrivals); glass-and-concrete building penetration loss L_pen = 22 dB; unassisted tunnel loss = 35 dB; path-loss exponent n = 3.5 (expressway macro), n = 3.0 (indoor)." }
        ]
      },
      {
        heading: "3.2 Busy-Hour Offered Load (Calculated)",
        table: {
          headers: ["Concurrent Users (U)", "Voice Load A_v (Erl)", "Emergency Load A_e (Erl)", "Total Voice+Emg (Erl)", "Airport Voice (75%, Erl)", "Expressway Voice (25%, Erl)", "Data DL Demand (Mbps)", "Data UL + CCTV (Mbps)", "Inbound Roamers"],
          rows: [
            ["5,000", "200", "5", "205", "150", "50", "1,250", "596", "1,750"],
            ["20,000", "800", "20", "820", "600", "200", "5,000", "2,096", "7,000"],
            ["50,000", "2,000", "50", "2,050", "1,500", "500", "12,500", "5,096", "17,500"],
            ["100,000", "4,000", "100", "4,100", "3,000", "1,000", "25,000", "10,096", "35,000"]
          ]
        }
      },
      {
        heading: "3.3 Erlang-B Channel Sizing per Sector (GoS = 2%)",
        paragraphs: [
          "Using the exact recursive Erlang-B formula B(C, A) = [A^C / C!] / sum_{k=0}^C [A^k / k!], with hotspot skew factors (1.35x airport sector peak, 1.25x expressway sector peak), the required Traffic Channel Equivalents (TCE) per sector at 2% GoS versus provisioned baseline channels are:"
        ],
        table: {
          headers: ["Users", "Solution", "Airport Sector Load (Erl)", "Req Ch (2% GoS)", "Prov Ch (Airport)", "Road Sector Load (Erl)", "Req Ch (2% GoS)", "Prov Ch (Road)", "Calc Weighted Blocking (%)"],
          rows: [
            ["5,000", "S1", "20.25", "29", "96", "2.50", "7", "44", "0.000%"],
            ["5,000", "S2", "11.25", "18", "76", "1.84", "6", "56", "0.000%"],
            ["5,000", "S3", "3.89", "9", "48", "2.23", "6", "48", "0.000%"],
            ["20,000", "S1", "81.00", "93", "96", "10.00", "17", "44", "0.862%"],
            ["20,000", "S2", "45.00", "56", "76", "7.35", "13", "56", "0.001%"],
            ["20,000", "S3", "15.58", "23", "48", "8.93", "15", "48", "0.000%"],
            ["50,000", "S1", "202.50", "217", "96", "25.00", "34", "44", "39.771%"],
            ["50,000", "S2", "112.50", "126", "76", "18.38", "26", "56", "25.545%"],
            ["50,000", "S3", "38.94", "49", "48", "22.32", "31", "48", "1.734%"],
            ["100,000", "S1", "405.00", "420", "96", "50.00", "61", "44", "61.944%"],
            ["100,000", "S2", "225.00", "240", "76", "36.76", "47", "56", "49.851%"],
            ["100,000", "S3", "77.88", "90", "48", "44.64", "55", "48", "31.877%"]
          ]
        }
      },
      {
        heading: "3.4 Cluster Size, Reuse Distance (D = R*sqrt(3N)) & SIR Analysis",
        paragraphs: [
          "Applying the hexagonal co-channel reuse formula D = R * sqrt(3N) and SIR(dB) = 10*log10[(3N)^(n/2) / i_0] with first-tier directional/wall-isolated interferers i_0 = 2:"
        ],
        table: {
          headers: ["Solution & Zone", "Cluster Size N", "Cell Radius R (km)", "D/R = sqrt(3N)", "Reuse Distance D (km)", "Path-Loss Exp n", "Raw SIR (dB)", "CoMP/ICIC Gain (dB)", "Effective SINR (dB)"],
          rows: [
            ["S1 Expressway Macro (120° 3-sec)", "4", "1.600", "3.464", "5.543", "3.5", "15.88", "0.0", "15.88"],
            ["S2 Expressway C-RAN (3-sec FFR)", "3", "1.200", "3.000", "3.600", "3.5", "13.69", "+4.5", "18.19"],
            ["S3 Indoor Small Cells (Wall-Iso)", "4", "0.065", "3.464", "0.225", "3.0", "13.18", "+2.0", "15.18"]
          ]
        }
      },
      {
        heading: "3.5 Link Budget: Expressway Tunnel & Deep Boarding Gate (1800 / 2300 MHz)",
        paragraphs: [
          "Link budgets compare outdoor macro penetration against in-building and tunnel solutions (thermal noise + 7 dB UE NF over 180 kHz PRB/narrowband bearer = -96.2 dBm; QPSK 1/2 sensitivity = -92.0 dBm; 64-QAM sensitivity = -74.0 dBm):"
        ],
        table: {
          headers: ["Link Budget Parameter", "Tunnel Leaky Feeder (S1)", "Tunnel C-RAN RRH (S2)", "Gate: Outdoor Macro Only", "Gate: Indoor DAS (S1)", "Gate: Small Cell (S3)"],
          rows: [
            ["Carrier Frequency (MHz)", "1800", "1800", "1800", "1800", "2300"],
            ["Tx Power (dBm) + Ant Gain (dBi) - Cable Loss (dB)", "43 + 2 - 18", "43 + 7 - 3", "46 + 17 - 3", "30 + 3 - 8", "24 + 4 - 1.5"],
            ["EIRP (dBm)", "27.0", "47.0", "60.0", "25.0", "26.5"],
            ["Distance (m) / Path Loss (dB)", "35 m / 58.4", "300 m / 75.2", "900 m / 96.6", "45 m / 70.6", "35 m / 70.6"],
            ["Penetration / Body Loss (dB)", "8.0", "8.0", "22.0", "6.0", "4.0"],
            ["Shadow Fading Margin (dB)", "8.0", "8.0", "10.0", "6.0", "5.0"],
            ["Received Signal Level RSL (dBm)", "-47.4", "-44.2", "-68.6", "-57.6", "-53.1"],
            ["QPSK Link Margin vs -92 dBm (dB)", "+44.6 dB", "+47.8 dB", "+23.4 dB (Fails 64-QAM deep indoor)", "+34.4 dB", "+38.9 dB"]
          ]
        }
      },
      {
        heading: "3.6 Comparative Resource Totals & Why the Lowest-Cost Option Fails at Peak",
        table: {
          headers: ["Resource Item", "S1 (Macro + DAS)", "S2 (C-RAN + RRH)", "S3 (Small Cells + Local Core)"],
          rows: [
            ["Total Sectors / Cells", "35 (24 Road + 1 Tunnel + 6 Apron + 4 DAS)", "52 (30 Road + 4 Tunnel + 18 Indoor/Apron)", "80 (24 Road + 4 Tunnel + 4 Apron + 48 Small Cells)"],
            ["Remote Units / Radio Heads", "30 DAS Antennas + 11 Macro/Tunnel", "52 RRHs", "48 Small Cells + 32 Macro/Micro Sectors"],
            ["Carriers Provisioned", "10 MHz Road + 2x10 MHz Indoor", "20 MHz + 20 MHz FDD + 20 MHz TDD", "10+20 MHz Road + 20+20 MHz Indoor TDD"],
            ["Control-Channel & Handoff Reserve", "6 CCH + 4 Emg + 3 HO ch/sector", "6 CCH + 4 Emg + 4 HO ch/sector", "6 CCH + 3 Emg + 3 HO ch/cell"],
            ["Fibre / Tower / Power Footprint", "10 towers, 6 km fibre, ~48 kW", "10 poles, 34 km dark fibre rings, ~38 kW", "8 towers + 48 PoE++ small cells + Edge DC, ~44 kW"],
            ["Relative Capex Rank", "Lowest (1.0x)", "Medium (1.35x)", "Highest Initial (1.55x)"]
          ]
        },
        paragraphs: [
          "Why the Lowest-Cost Option (S1) Fails During Holiday Peaks: S1 is ~35% cheaper upfront because it connects 30 passive/active DAS antennas to just 4 shared baseband sectors. However, DAS only spreads RF coverage—it does not split baseband capacity. At 50,000 holiday users, each terminal sector receives 202.50 Erlangs against 96 provisioned channels, causing 39.77% calculated (47.17% simulated) voice blocking, severe PRACH contention during simultaneous flights, and ~40% dropped handoffs at the 120 km/h tunnel exit."
        ]
      }
    ]
  },
  {
    id: "Task04",
    num: 4,
    marks: 4,
    title: "TASK 4 – NIGHT, WEEKDAY-PEAK AND HOLIDAY-RUSH CONDITIONS",
    subtitle: "Pre-Simulation Predictions & Underlying Radio/Network Mechanisms",
    sections: [
      {
        heading: "4.1 Operating Condition Definitions",
        bullets: [
          { prefix: "Night Condition (~5,000 users): ", text: "01:00–04:00 hrs; 2–4 flights/hr, sparse expressway traffic at 120 km/h, all equipment healthy, ~1,750 inbound roamers." },
          { prefix: "Weekday-Peak Condition (~20,000 users): ", text: "08:00–11:00 & 17:00–20:00 hrs; 20–25 flights/hr, busy commuter buses & taxis, ~7,000 roamers, 24 CCTV streams active." },
          { prefix: "Holiday-Rush Condition (50,000–100,000 users): ", text: "Peak holiday bank; flights landing every 2 min (30–35 flights/hr), packed departure/arrival gates, bumper-to-bumper expressway + full-speed buses, 17,500–35,000 roamers." }
        ]
      },
      {
        heading: "4.2 Pre-Experiment Predictions (Written Prior to Simulation)",
        table: {
          headers: ["Condition & Metric (Predicted)", "S1 (Macro + Indoor DAS)", "S2 (C-RAN BBU Hub + RRH)", "S3 (Small Cells + Local Core)"],
          rows: [
            ["Night (5k): Blocking / Delay / HO Fail / TP", "<0.1% / ~40 ms / ~4% / ~2.1 Mbps", "0% / ~32 ms / <1% / ~4.0 Mbps", "0% / ~20 ms / <1% / ~6.2 Mbps"],
            ["Weekday Peak (20k): Blocking / Delay / HO Fail / TP", "~1% / ~50 ms / ~12% / ~0.55 Mbps", "<0.1% / ~36 ms / ~1% / ~1.0 Mbps", "0% / ~22 ms / ~1% / ~1.55 Mbps"],
            ["Holiday Rush (50k–100k): Blocking / Delay / HO Fail / TP", "40–65% / 120–280 ms / 35–70% / 0.1–0.2 Mbps", "25–55% / 45–65 ms / ~2% / 0.2–0.4 Mbps", "1–25% / 22–28 ms / ~1.5% / 0.3–0.6 Mbps"]
          ]
        },
        paragraphs: [
          "Technical Mechanisms Behind Predictions: (1) Night: Erlang-B utilization <20% across all systems so queueing and CCI are minimal; S1 already suffers minor (~4%) tunnel-exit handoff misses due to inter-BSC hard handoff latency across the 55 m overlap at 120 km/h. (2) Weekday Peak (20k): S1's 4 terminal sectors cross 81 Erlangs (approaching their 96-channel limit), pushing blocking near 1% and raising PRACH backoff; S2 and S3 remain well below saturation. (3) Holiday Rush (50k–100k): S1 collapses from severe indoor Erlang-B overflow, PRACH collisions during clustered arrivals, and BSC/MSC queueing that stretches handoff execution past the 1.65 s tunnel-exit dwell window. S2 keeps expressway handoffs >98% via intra-BBU CoMP, but CPRI fronthaul saturation and 12-sector indoor exhaustion drive 25–55% blocking. S3 maintains <2% blocking at 50k via 48-cell spatial reuse and ~22 ms access delay via local core breakout, only saturating above 65k users."
        ]
      }
    ]
  },
  {
    id: "Task05",
    num: 5,
    marks: 3,
    title: "TASK 5 – PLAN THE CAPACITY EXPANSION PATH",
    subtitle: "Phased Scaling from 5,000 to 100,000 Users & Weekday vs. Holiday Suitability",
    sections: [
      {
        heading: "5.1 Phased Expansion Matrix (5,000 -> 20,000 -> 50,000 -> 100,000 Users)",
        table: {
          headers: ["Growth Stage", "S1 (Macro + DAS) Action", "S2 (C-RAN) Action", "S3 (Small Cells + Local Core) Action", "Capacity Gain vs. Interference / Cost / HO Signalling"],
          rows: [
            ["5k -> 20k", "Add 2nd 10 MHz LTE carrier on indoor DAS sectors; enable CSFB offload.", "Activate Band 1 (20 MHz) RRH carrier; enable dynamic FFR.", "Zero RF expansion needed (utilization <30%); tune X2/S1 timers.", "Carrier addition doubles capacity with +0 dB CCI, low CAPEX, and zero extra HO."],
            ["20k -> 50k", "Split DAS into 12 RF zones (requires new optical splitters & 8 new BTS shelves) + add 6-sector road macro.", "Add 8 indoor RRHs + upgrade CPRI to eCPRI 25G compression + add BBU blades.", "Add 2nd 20 MHz TDD carrier (Band 40) on 24 hotspot small cells; expand local MME licence.", "S1 suffers major DAS rewiring cost; S2 drops fronthaul load via eCPRI; S3 doubles capacity cheaply via carrier aggregation (+1 dB ACI manageable)."],
            ["50k -> 100k", "Replace passive DAS with active multi-band MIMO DAS (24 zones) + upgrade city MSC/MME backhaul.", "Deploy 16 more terminal RRHs + 2x20 MHz CA + local edge UPF breakout.", "Densify 48 -> 72 small cells (n78 3.5 GHz) + split expressway macro (8 -> 16 sites) + scale local core cluster.", "Cell splitting raises capacity +50–100%, increases indoor HO signalling (+45% X2/TAU) and requires careful N=4 tuning to control adjacent-gate CCI."]
          ]
        }
      },
      {
        heading: "5.2 Weekday vs. Holiday-Peak Verdict",
        paragraphs: [
          "Normal Weekday Operation (<=20,000 users): Solution 2 (C-RAN) is optimal for normal weekdays because it satisfies 0.000%–0.001% blocking, delivers >99.5% 120 km/h expressway handoff reliability via intra-BBU coordination, avoids small-cell ceiling density CAPEX, and centralizes maintenance in a single airport BBU room.",
          "Holiday Peaks (50,000–100,000 users): Solution 3 (Neutral-Host Small Cells + Local Core + Macro Overlay) is decisively superior during holiday rushes because 48+ indoor small cells multiply spatial reuse across packed gates (keeping 50k blocking at 1.15% vs 30.02% for S2 and 47.17% for S1) while local core breakout absorbs roamer Attach storms without saturating city WAN links."
        ]
      }
    ]
  },
  {
    id: "Task06",
    num: 6,
    marks: 3,
    title: "TASK 6 – DESIGN HIGH-SPEED AND INTER-SWITCH HANDOFF",
    subtitle: "120 km/h Bus Tunnel-Exit Inter-Controller / Inter-MSC Handoff Sequence & Failure Recovery",
    images: [
      {
        file: "fig_handoff_task6.png",
        caption: "Figure 6.1: Message Sequence Chart for Successful & Failed Inter-Controller/Inter-MSC Handoff at 120 km/h Tunnel Exit"
      }
    ],
    sections: [
      {
        heading: "6.1 Handoff Classification & Ordered Sequence (Solution 1 Baseline)",
        paragraphs: [
          "When an airport bus travelling at v = 120 km/h (33.33 m/s) exits the last expressway macro/tunnel cell (served by Expressway BSC-A / MME-A / MSC-A) and enters the airport perimeter/terminal cell (served by Airport BSC-B / MME-B / MSC-B), the transition is classified as an Inter-Cell, Inter-Controller, Inter-MSC/MME Hard Handoff (Break-Before-Make in GSM/LTE-FDD; Mobile-Assisted Handoff — MAHO)."
        ],
        bullets: [
          { prefix: "1. Measurement (MAHO): ", text: "UE/MS continuously measures serving and neighbour cell RSRP/RxLev and sends periodic/event-triggered Measurement Reports (LTE Event A3: RSRP_target > RSRP_source + 3 dB hysteresis for Time-To-Trigger TTT = 160 ms)." },
          { prefix: "2. Trigger & Target Choice: ", text: "Source BTS/eNodeB forwards measurement report to BSC-A/MME-A; controller confirms target cell lies in BSC-B/MSC-B's Location/Tracking Area and initiates inter-switch handoff." },
          { prefix: "3. Resource Reservation: ", text: "MSC-A sends MAP Prepare-Handover (or MME-A sends S1-AP Handover Required -> S10 Forward Relocation Request) to MSC-B/MME-B, which instructs Target eNodeB/BSC-B to reserve a TCH/PRB slot, C-RNTI, and dedicated RACH preamble." },
          { prefix: "4. Switching: ", text: "Target returns Handover Request Ack; Source sends RRC Connection Reconfiguration / Handover Command to UE. UE tunes to target frequency, transmits RACH preamble, and exchanges RRC Reconfiguration Complete." },
          { prefix: "5. Path Switch & Release: ", text: "Target MME-B/MSC-B switches the SGW/PGW (or voice trunk) bearer path to the target cell and sends Release Resources to Source BSC-A/eNodeB-A." }
        ]
      },
      {
        heading: "6.2 Hard vs. Soft vs. Mobile-Assisted Handoff Trade-offs",
        paragraphs: [
          "Hard Handoff (LTE/GSM): Uses one radio link at a time (low baseband overhead), but incurs a 30–60 ms break and higher drop risk if the HO Command fails during rapid tunnel-exit shadowing. Soft Handoff (CDMA/WCDMA): Dual active links (Make-Before-Break) eliminate drops at cell edges (~2x forward/reverse link & controller load) but is unavailable across different frequencies/inter-MSC hard boundaries. MAHO offloads measurement to the UE every 100–480 ms, keeping uplink signalling light while enabling proactive target ranking."
        ]
      },
      {
        heading: "6.3 Dwell Time Calculation, Success Trace vs. Failure & Recovery",
        paragraphs: [
          "At v = 120 km/h = 33.33 m/s:",
          "• Successful Case (Expanded Overlap Zone = 75 m, S2/S3 or tuned S1): Dwell time t_dwell = 75 m / 33.33 m/s = 2.25 s. With TTT = 0.16 s + measurement/core signalling = 0.85 s (S2) to 1.15 s (S3), t_exec < t_dwell by >1.10 s margin -> Handoff succeeds reliably (100% in TC1 simulation).",
          "• Failed Case (Unassisted Tunnel Exit Overlap = 35 m–55 m in congested S1): For 35 m sharp tunnel-exit portal drop, t_dwell = 35 m / 33.33 m/s = 1.05 s (and 55 m gives 1.65 s). Under 50k holiday load, S1's inter-BSC/city-MSC reservation takes t_exec = 1.47 s (or >1.65 s during peak bursts). The UE loses serving signal (-18 dB diffraction drop outside tunnel mouth) before the HO Command arrives, triggering Radio Link Failure (T310 expiry) -> 30.7% failure rate observed in TC1 (69.3% success).",
          "• Recovery Action: UE immediately initiates RRC Connection Re-establishment (timer T311) on the strongest airport perimeter cell, sending C-RNTI + shortMAC-I; target cell fetches UE context over S1/X2 (or falls back to new NAS Service Request) within 350–600 ms, while permanent fix extends tunnel leaky-feeder 100 m past the portal to guarantee t_dwell >= 3.0 s."
        ]
      },
      {
        heading: "6.4 Handoff Control Pseudocode (Course Convention)",
        code: `PROCEDURE Inter_Switch_Handoff_120kmh(UE, Src_eNB, Src_MME, Tgt_MME, Tgt_eNB):
  WHILE UE.state == CONNECTED DO
    UE.Measure(RSRP_src, RSRP_tgt)
    IF (RSRP_tgt > RSRP_src + Hyst_3dB) FOR (TTT == 160 ms) THEN
      SEND MeasurementReport(UE -> Src_eNB -> Src_MME)
      IF Tgt_eNB NOT IN Src_MME.Area THEN
        SEND S10_Forward_Relocation_Req(Src_MME -> Tgt_MME, UE_Context)
        Tgt_MME.Reserve_Resources(Tgt_eNB, PRB_Alloc, Ded_Preamble)
        IF Dwell_Time_Remaining > Exec_Latency THEN
          SEND HO_Command(Tgt_MME -> Src_MME -> Src_eNB -> UE)
          UE.Sync_RACH(Tgt_eNB); SEND HO_Complete(UE -> Tgt_eNB)
          Tgt_MME.Switch_Bearer_Path(SGW); Src_MME.Release(Src_eNB)
          RETURN HANDOFF_SUCCESS
        ELSE
          /* Dwell time exhausted at 120 km/h tunnel exit -> RLF */
          UE.Trigger_RLF_Timer(T310); UE.Cell_Reselect(Tgt_eNB)
          UE.RRC_Reestablishment(T311, shortMAC_I)
          RETURN RECOVERED_VIA_REESTABLISHMENT
        END IF
      END IF
    END IF
  END WHILE
END PROCEDURE`
      }
    ]
  }
];
