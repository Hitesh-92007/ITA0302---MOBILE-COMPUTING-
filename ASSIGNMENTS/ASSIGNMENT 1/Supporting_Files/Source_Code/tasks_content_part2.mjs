// tasks_content_part2.mjs — Tasks 7 to 12 for ITA0302 Assignment 1 (Hitesh C, 192524005)
export const TASKS_PART2 = [
  {
    id: "Task07",
    num: 7,
    marks: 4,
    title: "TASK 7 – RADIO INTERFACE, PROTOCOL STACK AND ROAMING",
    subtitle: "Logical Channels, Uu/S1/S6a Protocol Stack, Emergency Call Setup & Roamer PLMN Registration",
    images: [
      {
        file: "fig_protocol_task7.png",
        caption: "Figure 7.1: LTE-A Radio Protocol Stack, Logical Channel Mapping, Boarding-Gate Emergency Call & Roamer PLMN Registration Flow"
      }
    ],
    sections: [
      {
        heading: "7.1 Logical Channels & Air/Controller/Core Protocol Stack",
        paragraphs: [
          "In our chosen OFDMA/SC-FDMA LTE-A baseline (with VoLTE & CSFB/MSC interworking), radio messages pass across Uu (Air), S1-MME/S1-U (RAN-to-Core, equivalent to Abis+A), and S6a/MAP (MME/VLR-to-HSS/HLR):"
        ],
        table: {
          headers: ["Channel Type", "Logical Channel", "Transport / Physical Mapping", "Role in Airport & Expressway Network"],
          rows: [
            ["Broadcast", "BCCH (Broadcast Control)", "BCH -> PBCH / DL-SCH -> PDSCH", "Broadcasts PLMN ID (MCC/MNC), Tracking Area Code (TAC), PRACH configuration, and Access Class Barring (ACB) parameters."],
            ["Paging", "PCCH (Paging Control)", "PCH -> PDSCH", "Alerts idle UEs at boarding gates or expressway for incoming calls/SMS using DRX paging cycles."],
            ["Random Access", "PRACH (Physical Random Access)", "RACH -> PRACH (64 orthogonal preambles)", "Contention-based initial uplink access when 400 arriving passengers power on or initiate calls simultaneously."],
            ["Dedicated Control", "CCCH / DCCH (SRB0, SRB1, SRB2)", "UL/DL-SCH -> PUSCH/PDSCH", "Carries RRC Connection Setup, Measurement Reports (A3 handoff), NAS Attach, Authentication, and Bearer Setup."],
            ["Traffic", "DTCH (Dedicated Traffic)", "UL/DL-SCH -> PUSCH/PDSCH", "Carries user voice (QCI-1 AMR-WB), emergency voice (QCI-1 / ARP-1), payment transactions (QCI-6), and terminal CCTV upload (QCI-8)."]
          ]
        }
      },
      {
        heading: "7.2 Mobile-Originated Emergency Call Trace (Boarding Gate)",
        bullets: [
          { prefix: "1. Channel Request: ", text: "User dials 112/911 at a packed boarding gate; UE transmits a PRACH preamble -> eNodeB/Small-Cell replies with Random Access Response (RAR, timing advance + UL grant) -> UE sends RRCConnectionRequest on CCCH with establishmentCause = 'emergency' (exempt from normal Access Class Barring)." },
          { prefix: "2. Assignment & Signalling Connection: ", text: "Small cell assigns SRB1 via RRCConnectionSetup -> UE replies RRCConnectionSetupComplete containing NAS Extended Service Request / Attach (Emergency)." },
          { prefix: "3. Authentication & Security: ", text: "Local MME/VLR performs expedited AKA security (note: 3GPP permits emergency calls even with unauthenticated/limited-service SIMs if HPLMN link lags) and checks IMEI against EIR if configured." },
          { prefix: "4. Call Setup Through Controller & Switch: ", text: "MME sends S1-AP Initial Context Setup Request with QCI-1 and ARP = 1 (pre-emption capability ON, vulnerability OFF). Small cell allocates dedicated DTCH resource blocks immediately (pre-empting low-priority video if congested)." },
          { prefix: "5. Connection to PSAP: ", text: "Local SGW/PGW-U routes SIP INVITE (urn:service:sos) via local P-CSCF/IMS (or MSC/GMSC ISUP trunk) across the PSTN gateway to the Airport Fire-and-Rescue / Public Safety Answering Point (PSAP)." }
        ]
      },
      {
        heading: "7.3 International Roamer PLMN Selection & Registration",
        paragraphs: [
          "When an inbound international traveller switches off airplane mode at the terminal: (1) UE scans EARFCN bands and reads SIB1/BCCH MCC+MNC; (2) PLMN Selection follows 3GPP TS 23.122 priority (Equivalent HPLMN -> User Controlled PLMN -> Operator Controlled PLMN stored on USIM -> highest RSRP VPLMN); (3) UE sends Attach Request (IMSI) over Uu/S1-MME to the Visited MME/VLR; (4) Visited MME queries the traveller's Home HSS/HLR across the PLMN boundary (IPX Diameter S6a / SS7 MAP) to obtain Authentication Vectors from AuC and subscriber QoS/roaming profile; (5) Upon mutual AKA verification, Visited VLR/MME stores the temporary GUTI/TMSI locally and sends Update Location Answer back to HLR/HSS so incoming calls/SMS can route via GMSC/IPX."
        ]
      },
      {
        heading: "7.4 Overload Risks & Mitigation (Radio, Controller, Core)",
        table: {
          headers: ["Plane / Segment", "Specific Delay or Overload Risk", "Engineering Mitigation"],
          rows: [
            ["Radio Side (Uu)", "PRACH preamble collisions & PDCCH CCE exhaustion during 400-passenger wide-body arrivals (46.47% collision in S1 TC2).", "Shorten PRACH periodicity (prach-ConfigIndex = 3, 1 ms), deploy multi-cell small-cell splitting, and enable smart Access Class Barring with emergency exemption."],
            ["Controller / RAN Side", "BBU RRC state-transition storms & CPRI fronthaul congestion from 24 HD CCTV streams + 35 flights/hr.", "Switch CPRI to functional-split eCPRI (reducing fronthaul 4x), offload CCTV via local terminal fibre/MEC, and extend UE inactivity timer to avoid ping-pong RRC releases."],
            ["Core Side (MME/VLR/HSS)", "Cross-PLMN S6a/MAP round-trip latency (~300–600 ms) to distant foreign HPLMNs causing Attach queue overflow.", "Deploy Local Airport MME/VLR + AuC vector pre-fetching (5-vector batches) + local UPF/PGW-U breakout so local alerts & payments avoid city WAN hairpins."]
          ]
        }
      }
    ]
  },
  {
    id: "Task08",
    num: 8,
    marks: 4,
    title: "TASK 8 – SET UP THE EVALUATION EXPERIMENT",
    subtitle: "Reproducible R 4.6.2 Discrete-Time & Monte Carlo Simulation Setup & Test Cases",
    sections: [
      {
        heading: "8.1 Simulation Platform, Simplifications & Configuration",
        paragraphs: [
          "Platform: R version 4.6.2 (2026-10-29) running Supporting_Files/Source_Code/sim_airport_corridor.R with deterministic seed set.seed(192524005). Exact analytical Erlang-B calculations and 300-tick (12 s/tick = 3,600 s busy hour) discrete-time Poisson call/roamer simulations were executed for all 3 architectures across U = 5,000, 20,000, 50,000, and 100,000 concurrent users under the identical flight burst schedule (flight arrival burst every 9 ticks = 33–35 flights/hr) and spatial split (75% airport / 25% expressway).",
          "Explicit Radio Simplifications: (1) Small-scale Rayleigh/Rician multipath fading is abstracted into a normal shadow/SINR variance term rather than symbol-level channel estimation; (2) AMC (adaptive modulation) is approximated via sector throughput vs. channel-utilization degradation rather than per-TTI subband CQI feedback; (3) Co-channel interference is aggregated via effective first-tier SINR and utilization load factors."
        ]
      },
      {
        heading: "8.2 Dedicated Test Cases Executed (TC1, TC2, TC3)",
        table: {
          headers: ["Test Case", "Scenario & Parameters", "Observed Key Results (Simulated)"],
          rows: [
            ["TC1: Expressway Tunnel @ 120 km/h", "1,000 vehicle trials at v = 33.33 m/s exiting the 2.5 km tunnel at 50k holiday load (overlap: S1 = 55 m, S2 = 80 m, S3 = 75 m).", "S1: t_dwell = 1.65 s, t_HO = 1.470 s, SINR = 11.21 dB -> 69.3% HO success. S2: t_dwell = 2.40 s, t_HO = 1.317 s, SINR = 16.79 dB -> 100.0%. S3: t_dwell = 2.25 s, t_HO = 1.149 s, SINR = 14.54 dB -> 100.0%."],
            ["TC2: Boarding Gate Roamer Burst", "1 flight (400 roamers, 18.7 RACH/s) and 3 simultaneous arrivals (1,200 roamers, 56.0 RACH/s) within a 30 s power-on window.", "At 1,200 roamers -> S1: 46.47% RACH collision, 1,535.0 ms reg delay, 55.61% 60s attach. S2: 12.97% RACH, 1,527.0 ms reg delay, 81.38% attach. S3: 3.08% RACH, 236.2 ms reg delay, 97.85% attach."],
            ["TC3: Single RF Unit Outage (50k)", "1,500-tick CRN evaluation at 50k users with 1 DAS antenna/sector (S1), 1 indoor RRH (S2), or 1 hotspot small cell (S3) failed.", "Blocking rises: S1 (48.10% -> 57.25%), S2 (30.35% -> 34.84%), S3 (1.80% -> 5.48%). Throughput drops: S1 -8.38%, S2 -4.59%, S3 -11.47% (remains highest at 0.494 Mbps)."]
          ]
        },
        images_inline: true
      }
    ],
    images: [
      {
        file: "fig4_task8_test_cases.png",
        caption: "Figure 8.1: Simulated Task 8 Test Case Results — (a) TC2 Boarding Gate Roamer Storm & (b) TC3 Single-Unit Outage Impact"
      }
    ]
  },
  {
    id: "Task09",
    num: 9,
    marks: 3,
    title: "TASK 9 – TABULATE AND PLOT THE RESULTS",
    subtitle: "Calculated vs. Simulated Metrics, Saturation Knees & Multi-Load Performance Plots",
    images: [
      {
        file: "fig1_blocking_vs_load.png",
        caption: "Figure 9.1: Call Blocking Probability vs. Concurrent Users (Simulated vs. Erlang-B Calculated, Showing Saturation Knees)"
      },
      {
        file: "fig2_throughput_and_delay.png",
        caption: "Figure 9.2: (a) Per-User Data Throughput (Simulated vs. Analytical) & (b) Radio Access + Core Signalling Delay"
      },
      {
        file: "fig3_handoff_and_utilization.png",
        caption: "Figure 9.3: (a) 120 km/h Expressway Handoff Success Rate & (b) Average Traffic Channel Utilization"
      }
    ],
    sections: [
      {
        heading: "9.1 Combined Results Table (Calculated vs. Simulated Clearly Separated)",
        table: {
          headers: ["Users", "Sol", "Calc Block (%)", "Sim Block (%)", "Sim Access Delay (ms)", "Sim HO Success (%)", "Calc TP (Mbps)", "Sim TP (Mbps)", "Calc Util (%)", "Sim Util (%)"],
          rows: [
            ["5,000", "S1", "0.000", "0.000", "43.02", "92.25", "2.153", "2.126", "17.24", "18.87"],
            ["5,000", "S2", "0.000", "0.000", "34.36", "99.25", "4.081", "4.056", "11.92", "11.89"],
            ["5,000", "S3", "0.000", "0.000", "21.15", "99.00", "6.296", "6.301", "7.25", "6.62"],
            ["20,000", "S1", "0.862", "0.550", "46.84", "84.50", "0.538", "0.503", "68.24", "71.89"],
            ["20,000", "S2", "0.001", "0.000", "35.44", "99.75", "1.020", "0.967", "47.69", "53.25"],
            ["20,000", "S3", "0.000", "0.000", "21.52", "99.00", "1.574", "1.513", "28.99", "29.11"],
            ["50,000", "S1", "39.771", "47.174", "105.22", "60.00", "0.215", "0.191", "88.52", "93.50"],
            ["50,000", "S2", "25.545", "30.020", "38.68", "99.25", "0.408", "0.371", "81.41", "84.44"],
            ["50,000", "S3", "1.734", "1.153", "21.92", "99.50", "0.630", "0.557", "71.07", "73.40"],
            ["100,000", "S1", "61.944", "70.039", "296.25", "21.00", "0.108", "0.094", "97.87", "98.85"],
            ["100,000", "S2", "49.851", "56.765", "54.23", "98.75", "0.204", "0.181", "90.91", "90.17"],
            ["100,000", "S3", "31.877", "23.997", "22.82", "99.25", "0.315", "0.267", "94.44", "94.56"]
          ]
        }
      },
      {
        heading: "9.2 Sharp Performance Drop (Saturation Knee) Identification",
        bullets: [
          { prefix: "Solution 1 (S1) Knee = ~20,000 Concurrent Users: ", text: "At 20k users, S1 channel utilization reaches 71.89% and tunnel-exit HO drops to 84.50%; immediately above 20k, blocking rockets from 0.550% to 47.174% at 50k and access delay jumps from 46.84 ms to 296.25 ms at 100k." },
          { prefix: "Solution 2 (S2) Knee = ~40,000–50,000 Concurrent Users: ", text: "S2 remains near 0% blocking through 20k, but once flight bursts push CPRI fronthaul past 40 Gbps and indoor RRH sectors past 76 channels, blocking leaps to 30.020% at 50k and 56.765% at 100k." },
          { prefix: "Solution 3 (S3) Knee = ~55,000–65,000 Concurrent Users: ", text: "S3 holds GoS below 2% through 50k users (1.153% simulated blocking, 21.92 ms delay), only crossing saturation between 55k and 100k (23.997% blocking) when all 48 indoor small cells reach 94.56% utilization." }
        ]
      }
    ]
  },
  {
    id: "Task10",
    num: 10,
    marks: 4,
    title: "TASK 10 – ANALYSE DISCREPANCIES",
    subtitle: "Task 4 Predictions vs. Task 9 Results, Mechanism Attribution & Field Validation Scope",
    sections: [
      {
        heading: "10.1 Prediction (Task 4) vs. Simulation (Task 9) Comparison",
        table: {
          headers: ["Solution & Load", "Task 4 Predicted (Block / Delay / HO Fail / TP)", "Task 9 Simulated (Block / Delay / HO Fail / TP)", "Root Cause of Discrepancy"],
          rows: [
            ["S1 @ 5k (Night)", "<0.1% / ~40 ms / ~4% / 2.1 Mbps", "0.000% / 43.02 ms / 7.75% / 2.126 Mbps", "Tunnel-exit HO failure (7.75% vs 4%) was higher than predicted because random speed/shadow jitter around the 1.65 s dwell boundary causes early RLF even at light load."],
            ["S1 @ 50k (Holiday)", "40–65% / 120–280 ms / 35–70% / 0.1–0.2 Mbps", "47.174% / 105.22 ms / 40.0% / 0.191 Mbps", "Simulated blocking (47.17%) exceeded analytical Erlang-B (39.77%) by +7.40% because 1.45x periodic flight arrival bursts create transient overload peaks above steady-state Poisson assumptions."],
            ["S2 @ 50k (Holiday)", "25–55% / 45–65 ms / ~2% / 0.2–0.4 Mbps", "30.020% / 38.68 ms / 0.75% / 0.371 Mbps", "Fronthaul drops during flight bursts lifted blocking from 25.55% (calc) to 30.02% (sim), while intra-BBU CoMP kept HO failure even lower (0.75%) than predicted."],
            ["S3 @ 100k (Peak)", "1–25% / 22–28 ms / ~1.5% / 0.3–0.6 Mbps", "23.997% / 22.82 ms / 0.75% / 0.267 Mbps", "Simulated blocking (24.00%) was LOWER than analytical Erlang-B (31.88%) because the 25% expressway macro segment remained less congested than the hotspot terminal, pulling weighted simulation drops down; throughput (0.267 Mbps) was lower than calc (0.315 Mbps) due to 0.18*utilization interference penalty."]
          ]
        }
      },
      {
        heading: "10.2 Unexpected Benefit Check & Field-Test Requirements",
        paragraphs: [
          "Unexpected Benefit Check: S3's 99.0%–99.5% expressway handoff success across all loads initially appeared universally superior, but checking TC1 vs. Task 9 reveals it depends on maintaining a 75 m macro overlap zone and offloading terminal signalling to the local core so highway macro controllers stay uncongested. Conversely, in TC3 (single-unit outage), S3 exhibited the largest relative throughput percentage drop (-11.47%) inside the affected gate cluster (though still beating S1/S2 in absolute throughput, 0.494 vs. 0.175/0.353 Mbps).",
          "Proven vs. Field-Verified Conclusions: (a) Proven by Erlang-B & simulation: S1's 4-zone DAS baseband bottleneck fails above 20k users, and local core breakout eliminates S6a/MME registration stalls during 1,200-roamer arrival bursts. (b) Requires On-Site Drive & Walk Tests: Exact 22 dB coated-glass terminal penetration loss, multi-path waveguide attenuation inside the 2.5 km cut-and-cover tunnel at 120 km/h, and inter-gate adjacent-channel leakage (ACI) across glass/steel concourses must be confirmed via physical expressway drive tests and terminal walk tests before commercial cutover."
        ]
      }
    ]
  },
  {
    id: "Task11",
    num: 11,
    marks: 4,
    title: "TASK 11 – FINALISE AND JUSTIFY THE SOLUTION",
    subtitle: "Selected Architecture, Practical Deployment Trade-offs, Minimum Go-Live BOM & Limitations",
    sections: [
      {
        heading: "11.1 Final Selection: Solution 3 Enhanced with C-RAN Tunnel/Expressway Coordination (S3+)",
        paragraphs: [
          "We select Solution 3 (Multi-Operator Neutral-Host Indoor Small Cells + Local Airport Core Node + Macro Expressway Overlay), enhanced with a C-RAN optical RRH chain for the 2.5 km tunnel and expressway approach. S3 is backed directly by our experimental evidence: (1) At 50,000 holiday users, S3 achieves 1.153% simulated voice blocking (meeting the <=2% GoS target) vs. 30.020% for S2 and 47.174% for S1, with 21.92 ms access delay vs. 105.22 ms (S1); (2) In TC2 (3 simultaneous arrivals = 1,200 roamers), S3 achieves 97.85% 60-second attach success with 3.08% RACH collision vs. 55.61% / 46.47% for S1; (3) Adding C-RAN RRH coordination inside the tunnel guarantees 100.0% TC1 handoff success at 120 km/h."
        ]
      },
      {
        heading: "11.2 Practical Deployment Comparison (Airport Operations, Power & Maintenance)",
        table: {
          headers: ["Operational Factor", "S1 (Macro + DAS)", "S2 (C-RAN + RRH)", "S3 (Small Cells + Local Core)"],
          rows: [
            ["Live-Airport Installation Difficulty", "High disruption: heavy 7/8\" coaxial risers, optical splitters & ceiling core-drilling across active concourses.", "Moderate: thin armoured fibre to RRHs, requires clean BBU air-conditioned hub room.", "Low-to-Moderate: PoE++ Cat6A/fibre ceiling small cells installed gate-by-gate overnight during 01:00–04:00 curfews."],
            ["Power Footprint", "~48 kW (high-power macro + active DAS hubs + BDA cooling).", "~38 kW (lowest RF power, concentrated cooling in BBU hub).", "~44 kW (distributed PoE++ switches + compact Airport Edge Core UPS)."],
            ["Maintenance Effort", "High manual passive/BDA balancing; single DAS hub fault blacks out whole zone.", "Low RF maintenance; all BBU blades centralized in 1 room.", "Modular: swap individual ceiling pico-cell in 15 min without affecting adjacent gates; local core needs 24/7 NOC monitoring."]
          ]
        }
      },
      {
        heading: "11.3 Minimum Go-Live Equipment, Carriers & Protective Measures",
        bullets: [
          { prefix: "Minimum Equipment & Carriers: ", text: "8 three-sector macro sites along the 24 km expressway (Band 8 10 MHz + Band 3 20 MHz), 4 tunnel optical RRHs (75 m portal overlap), 4 outdoor apron/cargo/fire-rescue microcells, 48 neutral-host indoor small cells (Band 40 20 MHz TDD, Day-1; Band 3/n78 CA ready for >55k expansion), redundant Local Airport Core (MME/VLR + Local UPF/PGW-U + HSS proxy) with 10 Gbps dual-route WAN backhaul to City Core." },
          { prefix: "Protective Measures: ", text: "Dedicated 4 Emergency Guard Channels + ARP-1 pre-emption per cell; 12-hour N+1 UPS + diesel generator at Airport Core & Tunnel portals; Access Class Barring (ACB) with AC 11–15 exemption; SON automated neighbour-relation (ANR) & eICIC." },
          { prefix: "Admitted Limitation: ", text: "At 100,000 concurrent holiday users without deploying the Task 5 second 20 MHz TDD carrier and 55k->100k small-cell split (48 -> 72 cells), S3's blocking rises to 23.997% (simulated) / 31.877% (calculated), and single-site airport core failure forces costly WAN rerouting (addressed in Task 12)." }
        ]
      }
    ]
  },
  {
    id: "Task12",
    num: 12,
    marks: 8,
    title: "TASK 12 – DESIGN CHALLENGE: FOG DELAY WITH CORE SWITCHING-SITE FAILURE",
    subtitle: "6-Hour 25,000-Passenger International Terminal Standstill + 300 km Backup Core Rerouting",
    images: [
      {
        file: "fig_task12_arch.png",
        caption: "Figure 12.1: Revised Geo-Redundant Resilient Architecture (Modify + Partial Redesign)"
      },
      {
        file: "fig5_task12_fog_resilience.png",
        caption: "Figure 12.2: Quantified Impact & Recovery — (a) Voice Blocking & (b) Emergency Call Success Rate"
      }
    ],
    sections: [
      {
        heading: "12A. Impact Analysis (2 Marks)",
        paragraphs: [
          "Changed Demand Profile: Dense fog cancels/delays 40 departures, trapping 25,000 passengers inside the International Terminal alone for 6 continuous hours (turning a transient 45-minute gate dwell into a stationary 25,000-person crowd across 28 international small cells). Anxious passengers rebooking flights and calling families raise BHCA from 1.2 to 2.8 calls/user/hr and mean holding time from 120 s to 180 s => 0.140 Erlangs/user => 25,000 x 0.140 = 3,500 Erlangs in the International Terminal (nearly 4x the normal 50k terminal load of 900 Erlangs!). Emergency/medical/security calls double, while 70% international roamers (~17,500 devices) trigger simultaneous Tracking Area Updates (TAU) and re-registrations when the local MSC/VLR & MME fails.",
          "Extra Delay of 300 km Backup Core: Moving all signalling to a backup core 300 km away adds 3.0 ms raw fibre RTT + ~24 ms across 12 metro/core router hops + ~260 ms backup processor queueing = +287 ms per signalling round trip (+2.30 s across an 8-message Attach/Setup flow).",
          "Invalidated Assumptions: (1) Spatial distribution (75% spread across two terminals + cargo + 25% expressway) collapses into 85%+ concentration in one terminal; (2) Poisson independent arrivals break down under periodic 6-hour rebooking waves and simultaneous core-failover re-attach storms; (3) Local core zero-WAN-latency assumption is invalidated, breaking 150 ms setup budgets and driving VLR/MME queue collapse."
        ]
      },
      {
        heading: "12B. Evaluate the Original Choice (2 Marks)",
        paragraphs: [
          "With the Local Airport Core down and traffic forced 300 km away over the original 28 International Terminal small cells (48 TCE/cell):",
          "• Offered Load per Small Cell = 3,500 Erl / 28 cells = 125.00 Erlangs/cell (against only 48 channels!).",
          "• Calculated Erlang-B Blocking = 62.08% (over 3 out of 5 calls fail).",
          "• Mean Call-Setup Delay jumps from 185 ms to 2,480 ms due to 300 km WAN RTT + backup core congestion (1,850 msg/s vs. 820 msg/s design capacity).",
          "• Emergency Call Success drops from 99.95% to 61.40% because PRACH congestion and un-synced VLR/MME contexts drop NAS Attach/Service Requests before emergency ARP-1 pre-emption can even execute on the core."
        ]
      },
      {
        heading: "12C. Decision: MODIFY + PARTIAL REDESIGN (2 Marks)",
        paragraphs: [
          "Verdict: The original S3 architecture CANNOT be retained unchanged (62.08% blocking and 61.40% emergency success are unacceptable), nor must the entire RAN be discarded. We MODIFY the core/control architecture and PARTIALLY REDESIGN the terminal capacity & survival layer:"
        ],
        bullets: [
          { prefix: "1. Geo-Redundant Active-Active Core Pool (S1-Flex / MSC-Pool): ", text: "Replace the single airport core node with S1-Flex multi-MME pooling linking airport small cells simultaneously to the Local Core, a 30 km City Metro Backup Core (primary failover <1.5 s, avoiding the 300 km hairpin unless regional disaster occurs), and the 300 km Tertiary Core, with continuous VLR/GUTI state replication to eliminate re-auth storms." },
          { prefix: "2. Local Survival Breakout (MEC / UPF-L): ", text: "Keep a lightweight hardware-bypass Local User Plane Function (UPF-L / SGW-L) in the airport racks so CCTV, payment terminals, and local emergency SIP trunks stay operational even if all MME control planes fail over." },
          { prefix: "3. Surge Cell Layout & Carrier Activation: ", text: "Deploy 12 portable Cell-on-Wheels / temporary indoor pico-cells in departure lounges (28 -> 40 cells) and activate the 2nd 20 MHz TDD carrier (48 -> 72 TCE/cell)." },
          { prefix: "4. Emergency Priorities, ACB & Timer Tuning: ", text: "Reserve 8 Emergency Guard Channels/cell; activate Access Class Barring (ACB) throttling bulk social/video for AC 0–9 while exempting AC 11–15 (staff/fire/emergency); steer 35% of voice/messaging onto Terminal Wi-Fi (VoWiFi offload, lowering cellular load 3,500 -> 2,275 Erlangs = 56.88 Erl/cell); extend periodic TAU/T3212 timer from 12 min to 60 min and increase expressway-to-terminal HO hysteresis (+2 dB) to keep stranded buses off congested terminal small cells." }
        ]
      },
      {
        heading: "12D. Evidence-Based Defence (2 Marks)",
        table: {
          headers: ["Performance Metric (Int'l Terminal)", "Original Normal (50k)", "Original S3 (Fog + Core Down)", "Modified/Redesigned S3+ (Fog + Core Down)", "Quantified Gain"],
          rows: [
            ["Effective Offered Voice Load (Erl)", "900.0", "3,500.0", "2,275.0 (with VoWiFi offload)", "-35.0% cellular load"],
            ["Active Cells / TCE per Cell", "28 / 48", "28 / 48", "40 / 72", "+114% total terminal TCE"],
            ["Offered Load per Cell (Erl)", "32.14", "125.00", "56.88", "-54.5% load/cell"],
            ["Voice Call Blocking (%)", "0.194%", "62.08%", "0.753%", "98.8% reduction in blocking"],
            ["Emergency Call Success (%)", "99.95%", "61.40%", "99.92%", "Restored to mission-critical SLA"],
            ["Mean Call Setup Delay (ms)", "185 ms", "2,480 ms", "340 ms", "7.3x faster call setup"],
            ["Control-Plane Signalling (msg/s)", "410", "1,850", "620", "-66.5% core signalling storm"]
          ]
        },
        paragraphs: [
          "Conclusion: By combining S1-Flex geo-pool failover, 12 surge pico-cells (+2nd carrier), VoWiFi offload, and ACB/TAU tuning, voice blocking falls from 62.08% to 0.753% (restoring <2% GoS) and emergency call success recovers from 61.40% to 99.92%.",
          "One Remaining Limitation: If the physical dark-fibre duct linking the airport to both the 30 km City Core and 300 km Tertiary Core is severed simultaneously (total WAN fibre cut), inbound roamers without pre-cached VLR/AuC vectors cannot authenticate against foreign HPLMNs until a satellite/microwave backup restores S6a connectivity.",
          "Validation Test to Prove Improvement: Conduct a staged off-peak chaos drill (01:30–03:30 hrs) by shutting down the primary airport MME/MSC interface while replaying a 25,000-UE synthetic signalling load on a RAN emulator, verifying <1.5 s S1-Flex failover, <=1% blocking at 57 Erl/cell, and 100% emergency 112/911 ARP-1 pre-emption under active ACB."
        ]
      }
    ]
  }
];
