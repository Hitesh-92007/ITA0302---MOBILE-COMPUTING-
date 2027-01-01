# TASK 12 – DESIGN CHALLENGE: FOG DELAY WITH CORE SWITCHING-SITE FAILURE (8 Marks)

**Student:** HITESH C | **Register No:** 192524005 | **Course:** ITA0302 (ITA03) – Mobile Computing
**Focus:** 6-Hour 25,000-Passenger International Terminal Standstill + 300 km Backup Core Rerouting

## 12A. Impact Analysis (2 Marks)

Changed Demand Profile: Dense fog cancels/delays 40 departures, trapping 25,000 passengers inside the International Terminal alone for 6 continuous hours (turning a transient 45-minute gate dwell into a stationary 25,000-person crowd across 28 international small cells). Anxious passengers rebooking flights and calling families raise BHCA from 1.2 to 2.8 calls/user/hr and mean holding time from 120 s to 180 s => 0.140 Erlangs/user => 25,000 x 0.140 = 3,500 Erlangs in the International Terminal (nearly 4x the normal 50k terminal load of 900 Erlangs!). Emergency/medical/security calls double, while 70% international roamers (~17,500 devices) trigger simultaneous Tracking Area Updates (TAU) and re-registrations when the local MSC/VLR & MME fails.

Extra Delay of 300 km Backup Core: Moving all signalling to a backup core 300 km away adds 3.0 ms raw fibre RTT + ~24 ms across 12 metro/core router hops + ~260 ms backup processor queueing = +287 ms per signalling round trip (+2.30 s across an 8-message Attach/Setup flow).

Invalidated Assumptions: (1) Spatial distribution (75% spread across two terminals + cargo + 25% expressway) collapses into 85%+ concentration in one terminal; (2) Poisson independent arrivals break down under periodic 6-hour rebooking waves and simultaneous core-failover re-attach storms; (3) Local core zero-WAN-latency assumption is invalidated, breaking 150 ms setup budgets and driving VLR/MME queue collapse.

## 12B. Evaluate the Original Choice (2 Marks)

With the Local Airport Core down and traffic forced 300 km away over the original 28 International Terminal small cells (48 TCE/cell):

• Offered Load per Small Cell = 3,500 Erl / 28 cells = 125.00 Erlangs/cell (against only 48 channels!).

• Calculated Erlang-B Blocking = 62.08% (over 3 out of 5 calls fail).

• Mean Call-Setup Delay jumps from 185 ms to 2,480 ms due to 300 km WAN RTT + backup core congestion (1,850 msg/s vs. 820 msg/s design capacity).

• Emergency Call Success drops from 99.95% to 61.40% because PRACH congestion and un-synced VLR/MME contexts drop NAS Attach/Service Requests before emergency ARP-1 pre-emption can even execute on the core.

## 12C. Decision: MODIFY + PARTIAL REDESIGN (2 Marks)

Verdict: The original S3 architecture CANNOT be retained unchanged (62.08% blocking and 61.40% emergency success are unacceptable), nor must the entire RAN be discarded. We MODIFY the core/control architecture and PARTIALLY REDESIGN the terminal capacity & survival layer:

- **1. Geo-Redundant Active-Active Core Pool (S1-Flex / MSC-Pool): **Replace the single airport core node with S1-Flex multi-MME pooling linking airport small cells simultaneously to the Local Core, a 30 km City Metro Backup Core (primary failover <1.5 s, avoiding the 300 km hairpin unless regional disaster occurs), and the 300 km Tertiary Core, with continuous VLR/GUTI state replication to eliminate re-auth storms.
- **2. Local Survival Breakout (MEC / UPF-L): **Keep a lightweight hardware-bypass Local User Plane Function (UPF-L / SGW-L) in the airport racks so CCTV, payment terminals, and local emergency SIP trunks stay operational even if all MME control planes fail over.
- **3. Surge Cell Layout & Carrier Activation: **Deploy 12 portable Cell-on-Wheels / temporary indoor pico-cells in departure lounges (28 -> 40 cells) and activate the 2nd 20 MHz TDD carrier (48 -> 72 TCE/cell).
- **4. Emergency Priorities, ACB & Timer Tuning: **Reserve 8 Emergency Guard Channels/cell; activate Access Class Barring (ACB) throttling bulk social/video for AC 0–9 while exempting AC 11–15 (staff/fire/emergency); steer 35% of voice/messaging onto Terminal Wi-Fi (VoWiFi offload, lowering cellular load 3,500 -> 2,275 Erlangs = 56.88 Erl/cell); extend periodic TAU/T3212 timer from 12 min to 60 min and increase expressway-to-terminal HO hysteresis (+2 dB) to keep stranded buses off congested terminal small cells.

## 12D. Evidence-Based Defence (2 Marks)

Conclusion: By combining S1-Flex geo-pool failover, 12 surge pico-cells (+2nd carrier), VoWiFi offload, and ACB/TAU tuning, voice blocking falls from 62.08% to 0.753% (restoring <2% GoS) and emergency call success recovers from 61.40% to 99.92%.

One Remaining Limitation: If the physical dark-fibre duct linking the airport to both the 30 km City Core and 300 km Tertiary Core is severed simultaneously (total WAN fibre cut), inbound roamers without pre-cached VLR/AuC vectors cannot authenticate against foreign HPLMNs until a satellite/microwave backup restores S6a connectivity.

Validation Test to Prove Improvement: Conduct a staged off-peak chaos drill (01:30–03:30 hrs) by shutting down the primary airport MME/MSC interface while replaying a 25,000-UE synthetic signalling load on a RAN emulator, verifying <1.5 s S1-Flex failover, <=1% blocking at 57 Erl/cell, and 100% emergency 112/911 ARP-1 pre-emption under active ACB.

| Performance Metric (Int'l Terminal) | Original Normal (50k) | Original S3 (Fog + Core Down) | Modified/Redesigned S3+ (Fog + Core Down) | Quantified Gain |
| --- | --- | --- | --- | --- |
| Effective Offered Voice Load (Erl) | 900.0 | 3,500.0 | 2,275.0 (with VoWiFi offload) | -35.0% cellular load |
| Active Cells / TCE per Cell | 28 / 48 | 28 / 48 | 40 / 72 | +114% total terminal TCE |
| Offered Load per Cell (Erl) | 32.14 | 125.00 | 56.88 | -54.5% load/cell |
| Voice Call Blocking (%) | 0.194% | 62.08% | 0.753% | 98.8% reduction in blocking |
| Emergency Call Success (%) | 99.95% | 61.40% | 99.92% | Restored to mission-critical SLA |
| Mean Call Setup Delay (ms) | 185 ms | 2,480 ms | 340 ms | 7.3x faster call setup |
| Control-Plane Signalling (msg/s) | 410 | 1,850 | 620 | -66.5% core signalling storm |

## Embedded Diagrams & Plots

- `Supporting_Files/fig_task12_arch.png` — Figure 12.1: Revised Geo-Redundant Resilient Architecture (Modify + Partial Redesign)
- `Supporting_Files/fig5_task12_fog_resilience.png` — Figure 12.2: Quantified Impact & Recovery — (a) Voice Blocking & (b) Emergency Call Success Rate
