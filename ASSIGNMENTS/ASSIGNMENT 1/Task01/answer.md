# TASK 1 – FORMULATE THREE MULTI-LAYER COVERAGE SOLUTIONS (5 Marks)

**Student:** HITESH C | **Register No:** 192524005 | **Course:** ITA0302 (ITA03) – Mobile Computing
**Focus:** Multi-Layer Cellular Architectures for International Airport & 24 km Expressway Corridor

## 1.1 Architectural Differentiation Across Candidate Solutions

To serve the 40 km² airport-and-expressway planning area (a 24 km access expressway with a 2.5 km cut-and-cover tunnel at up to 120 km/h, domestic and international terminals handling 35 flights/hour, cargo zone, apron, and fire-and-rescue station) across 5,000 to 100,000 concurrent users, three architecturally distinct multi-layer cellular solutions are formulated. They differ fundamentally in where RF signals are generated, where baseband/controller intelligence sits, and where core switching/gateway elements are placed—not merely in transmit power or antenna tilt.

| Architectural Dimension | Solution 1 (S1): Roadside Macro + Indoor DAS + City Core | Solution 2 (S2): Centralised RAN (C-RAN) + Airport BBU Hub | Solution 3 (S3): Neutral-Host Small Cells + Local Core + Macro Overlay |
| --- | --- | --- | --- |
| Where RF is Generated | High-power macro eNodeB/BTS radios at roadside towers; centralized terminal BTS/eNodeB hotel feeding passive/active indoor DAS antennas; tunnel portal leaky-feeder repeater. | Lightweight fibre-fed Remote Radio Heads (RRHs) distributed along road poles, tunnel ceiling (every 600 m), apron masts, and terminal ceilings. | 48 low-power neutral-host indoor small cells (pico/femto eNodeB/gNB) inside terminals + 24 roadside macro sectors + 4 tunnel micro-RRHs + 4 apron/cargo microcells. |
| Baseband / Controller Location | Distributed BBU / BSC at each roadside tower + dedicated DAS baseband hotel in terminal basement (4 RF sectors across 30 DAS remote antennas). | Centralised BBU Pool (vBSC/vRNC/eNodeB-BBU) inside 1 Airport Central BBU Hub connected to 52 RRHs via 4x10 Gbps CPRI/eCPRI optical rings. | Distributed small-cell baseband inside each ceiling pico-unit aggregated via Ethernet to a Small-Cell Security Gateway (SeGW/HeNB-GW) + roadside macro eNodeBs. |
| Switching & Core Placement | Regional City Core (30 km away): MSC/VLR, HLR/HSS, AuC, EIR, MME, SGW/PGW reached over microwave/metro fibre backhaul. | Regional City Core (30 km away): MSC/VLR, HLR/HSS, AuC, EIR, MME, SGW/PGW reached over redundant DWDM metro fibre. | On-Premise Local Core Node inside Airport Data Centre (Local MSC/VLR, MME/AMF, Local UPF/PGW-U breakout, HSS/VLR proxy cache) + IPX/PSTN peering to City Core. |
| Access Method & Carriers | FDMA/TDMA (GSM 900/1800) voice anchor + OFDMA/SC-FDMA (LTE Band 3 1800 MHz, 2x10 MHz indoor / 10 MHz road). | OFDMA (DL) / SC-FDMA (UL) across LTE Band 3 (1800 MHz, 20 MHz), Band 1 (2100 MHz, 20 MHz) & Band 40 TDD (2300 MHz, 20 MHz indoor/apron). | OFDMA/SC-FDMA (LTE Band 8 900 MHz + Band 3 1800 MHz expressway macro) + TDD Band 40/n78 (2300/3500 MHz, 20+20 MHz) neutral-host indoor small cells. |
| Frequency Reuse Pattern (N) | Expressway Macro: N = 4 (3-sector => 4x3 = 12 reuse). Indoor DAS: N = 1 simulcast per sector zone (4 isolated RF zones). | Expressway C-RAN: N = 3 with Fractional Frequency Reuse (FFR) & CoMP/eICIC. Indoor RRH: N = 1 dynamic coordinated scheduling. | Expressway Macro: N = 3 (3-sector). Indoor Small Cells: N = 4 (wall/floor isolated across gate clusters to suppress CCI). |

## 1.2 Zone-by-Zone Coverage Strategy

- **24 km Expressway (120 km/h): **S1 deploys 8 three-sector macro towers (3 km spacing, R = 1.6 km) with 120° high-gain directional antennas tilted along the highway. S2 deploys 10 three-sector RRH poles (2.4 km spacing, R = 1.2 km) tied to the central BBU hub so inter-pole handovers stay intra-BBU. S3 uses an 8-site Band 8/3 macro overlay (R = 1.6 km) optimized for high-speed mobility without small-cell ping-pong.
- **2.5 km Cut-and-Cover Tunnel: **S1 uses a radiating (leaky) coaxial feeder cable anchored to a portal BTS/eNodeB sector with bi-directional amplifiers (BDAs) every 500 m. S2 places 4 dual-polarised optical RRHs inside the tunnel (every 600 m) fed directly by dark fibre from the Airport BBU Hub. S3 deploys 4 tunnel micro-RRHs linked to the macro baseband overlay so tunnel users share the highway macro tracking area.
- **Check-in Halls & Boarding Gates (22 dB Glass/Concrete Loss): **S1 routes RF over optical DAS from the basement BTS hotel to 30 ceiling omni antennas split into 4 RF sector zones (bypassing the 22 dB facade loss). S2 mounts 12 indoor RRHs directly at check-in and gate piers, providing 3x more independent baseband cells than S1. S3 deploys 48 multi-operator neutral-host small cells (each covering R = 65 m at a gate island or check-in cluster) for massive spatial reuse.
- **Apron, Cargo Zone & Fire-and-Rescue Station: **S1 covers apron/cargo via 2 airport perimeter macro sites (6 sectors) with dedicated priority QoS on the fire-and-rescue sector. S2 uses 6 high-mast RRHs (4 apron/cargo, 2 fire-rescue/runway perimeter) managed by the BBU hub. S3 installs 4 ruggedised outdoor micro-cells with dedicated emergency ARP-1 pre-emption directly anchored to the local airport core node.

## 1.3 Justification for Carrying All Three Solutions Forward

All three architectures merit quantitative evaluation because they represent genuinely distinct capital-cost vs. scalability trade-offs: S1 minimizes base-station hardware and fibre trenches (lowest initial CAPEX) and is standard in regional deployments; S2 centralizes baseband compute to eliminate inter-site handover penalties at 120 km/h and suppress co-channel interference via CoMP; and S3 pushes capacity and core switching to the airport edge, eliminating WAN backhaul bottlenecks for local CCTV, payments, and mass roamer authentication.

## Embedded Diagrams & Plots

- `Supporting_Files/fig_arch_task1.png` — Figure 1.1: Labelled Multi-Layer Cellular Architectures (S1, S2, S3) Showing MS/UE, RAN, Switching/Core, Gateways & PLMN Boundary
