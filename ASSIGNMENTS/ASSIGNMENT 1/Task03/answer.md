# TASK 3 – QUANTIFY LOAD, CHANNELS AND LINK BUDGET (6 Marks)

**Student:** HITESH C | **Register No:** 192524005 | **Course:** ITA0302 (ITA03) – Mobile Computing
**Focus:** Common Assumptions, Erlang-B Sizing, Frequency Reuse SIR, Link Budgets & Resource Totals

## 3.1 Shared Assumptions (Applied Equally to S1, S2, and S3)

- **User Growth Tiers: **U = 5,000 -> 20,000 -> 50,000 -> 100,000 concurrent users across the 40 km² planning area (75% inside Airport Complex, 25% on 24 km Expressway + 2.5 km Tunnel).
- **Voice Traffic Model: **Calls per user per busy hour lambda_v = 1.20 BHCA; mean holding time H_v = 120 s (1/30 hr) => A_v = 0.040 Erlangs/user. Grade of Service (GoS) target P_b <= 2.0%.
- **Emergency Class (Separate Priority Class): **lambda_e = 0.015 BHCA/user; H_e = 240 s (1/15 hr) => A_e = 0.0010 Erlangs/user. GoS target P_b <= 0.1% via dedicated emergency guard channels & ARP-1 pre-emption.
- **Data, CCTV & IoT Share: **75% of human users active on packet data (mean 250 kbps DL / 100 kbps UL per concurrent user, 25% simultaneous transmission concurrency); 15% of devices are IoT baggage tags (telemetry only); plus 24 terminal HD CCTV live upload streams @ 4 Mbps each = 96 Mbps continuous UL.
- **Roamer & Penetration Assumptions: **35% average inbound international roamer share (70% at international arrivals); glass-and-concrete building penetration loss L_pen = 22 dB; unassisted tunnel loss = 35 dB; path-loss exponent n = 3.5 (expressway macro), n = 3.0 (indoor).

## 3.2 Busy-Hour Offered Load (Calculated)

| Concurrent Users (U) | Voice Load A_v (Erl) | Emergency Load A_e (Erl) | Total Voice+Emg (Erl) | Airport Voice (75%, Erl) | Expressway Voice (25%, Erl) | Data DL Demand (Mbps) | Data UL + CCTV (Mbps) | Inbound Roamers |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5,000 | 200 | 5 | 205 | 150 | 50 | 1,250 | 596 | 1,750 |
| 20,000 | 800 | 20 | 820 | 600 | 200 | 5,000 | 2,096 | 7,000 |
| 50,000 | 2,000 | 50 | 2,050 | 1,500 | 500 | 12,500 | 5,096 | 17,500 |
| 100,000 | 4,000 | 100 | 4,100 | 3,000 | 1,000 | 25,000 | 10,096 | 35,000 |

## 3.3 Erlang-B Channel Sizing per Sector (GoS = 2%)

Using the exact recursive Erlang-B formula B(C, A) = [A^C / C!] / sum_{k=0}^C [A^k / k!], with hotspot skew factors (1.35x airport sector peak, 1.25x expressway sector peak), the required Traffic Channel Equivalents (TCE) per sector at 2% GoS versus provisioned baseline channels are:

| Users | Solution | Airport Sector Load (Erl) | Req Ch (2% GoS) | Prov Ch (Airport) | Road Sector Load (Erl) | Req Ch (2% GoS) | Prov Ch (Road) | Calc Weighted Blocking (%) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5,000 | S1 | 20.25 | 29 | 96 | 2.50 | 7 | 44 | 0.000% |
| 5,000 | S2 | 11.25 | 18 | 76 | 1.84 | 6 | 56 | 0.000% |
| 5,000 | S3 | 3.89 | 9 | 48 | 2.23 | 6 | 48 | 0.000% |
| 20,000 | S1 | 81.00 | 93 | 96 | 10.00 | 17 | 44 | 0.862% |
| 20,000 | S2 | 45.00 | 56 | 76 | 7.35 | 13 | 56 | 0.001% |
| 20,000 | S3 | 15.58 | 23 | 48 | 8.93 | 15 | 48 | 0.000% |
| 50,000 | S1 | 202.50 | 217 | 96 | 25.00 | 34 | 44 | 39.771% |
| 50,000 | S2 | 112.50 | 126 | 76 | 18.38 | 26 | 56 | 25.545% |
| 50,000 | S3 | 38.94 | 49 | 48 | 22.32 | 31 | 48 | 1.734% |
| 100,000 | S1 | 405.00 | 420 | 96 | 50.00 | 61 | 44 | 61.944% |
| 100,000 | S2 | 225.00 | 240 | 76 | 36.76 | 47 | 56 | 49.851% |
| 100,000 | S3 | 77.88 | 90 | 48 | 44.64 | 55 | 48 | 31.877% |

## 3.4 Cluster Size, Reuse Distance (D = R*sqrt(3N)) & SIR Analysis

Applying the hexagonal co-channel reuse formula D = R * sqrt(3N) and SIR(dB) = 10*log10[(3N)^(n/2) / i_0] with first-tier directional/wall-isolated interferers i_0 = 2:

| Solution & Zone | Cluster Size N | Cell Radius R (km) | D/R = sqrt(3N) | Reuse Distance D (km) | Path-Loss Exp n | Raw SIR (dB) | CoMP/ICIC Gain (dB) | Effective SINR (dB) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| S1 Expressway Macro (120° 3-sec) | 4 | 1.600 | 3.464 | 5.543 | 3.5 | 15.88 | 0.0 | 15.88 |
| S2 Expressway C-RAN (3-sec FFR) | 3 | 1.200 | 3.000 | 3.600 | 3.5 | 13.69 | +4.5 | 18.19 |
| S3 Indoor Small Cells (Wall-Iso) | 4 | 0.065 | 3.464 | 0.225 | 3.0 | 13.18 | +2.0 | 15.18 |

## 3.5 Link Budget: Expressway Tunnel & Deep Boarding Gate (1800 / 2300 MHz)

Link budgets compare outdoor macro penetration against in-building and tunnel solutions (thermal noise + 7 dB UE NF over 180 kHz PRB/narrowband bearer = -96.2 dBm; QPSK 1/2 sensitivity = -92.0 dBm; 64-QAM sensitivity = -74.0 dBm):

| Link Budget Parameter | Tunnel Leaky Feeder (S1) | Tunnel C-RAN RRH (S2) | Gate: Outdoor Macro Only | Gate: Indoor DAS (S1) | Gate: Small Cell (S3) |
| --- | --- | --- | --- | --- | --- |
| Carrier Frequency (MHz) | 1800 | 1800 | 1800 | 1800 | 2300 |
| Tx Power (dBm) + Ant Gain (dBi) - Cable Loss (dB) | 43 + 2 - 18 | 43 + 7 - 3 | 46 + 17 - 3 | 30 + 3 - 8 | 24 + 4 - 1.5 |
| EIRP (dBm) | 27.0 | 47.0 | 60.0 | 25.0 | 26.5 |
| Distance (m) / Path Loss (dB) | 35 m / 58.4 | 300 m / 75.2 | 900 m / 96.6 | 45 m / 70.6 | 35 m / 70.6 |
| Penetration / Body Loss (dB) | 8.0 | 8.0 | 22.0 | 6.0 | 4.0 |
| Shadow Fading Margin (dB) | 8.0 | 8.0 | 10.0 | 6.0 | 5.0 |
| Received Signal Level RSL (dBm) | -47.4 | -44.2 | -68.6 | -57.6 | -53.1 |
| QPSK Link Margin vs -92 dBm (dB) | +44.6 dB | +47.8 dB | +23.4 dB (Fails 64-QAM deep indoor) | +34.4 dB | +38.9 dB |

## 3.6 Comparative Resource Totals & Why the Lowest-Cost Option Fails at Peak

Why the Lowest-Cost Option (S1) Fails During Holiday Peaks: S1 is ~35% cheaper upfront because it connects 30 passive/active DAS antennas to just 4 shared baseband sectors. However, DAS only spreads RF coverage—it does not split baseband capacity. At 50,000 holiday users, each terminal sector receives 202.50 Erlangs against 96 provisioned channels, causing 39.77% calculated (47.17% simulated) voice blocking, severe PRACH contention during simultaneous flights, and ~40% dropped handoffs at the 120 km/h tunnel exit.

| Resource Item | S1 (Macro + DAS) | S2 (C-RAN + RRH) | S3 (Small Cells + Local Core) |
| --- | --- | --- | --- |
| Total Sectors / Cells | 35 (24 Road + 1 Tunnel + 6 Apron + 4 DAS) | 52 (30 Road + 4 Tunnel + 18 Indoor/Apron) | 80 (24 Road + 4 Tunnel + 4 Apron + 48 Small Cells) |
| Remote Units / Radio Heads | 30 DAS Antennas + 11 Macro/Tunnel | 52 RRHs | 48 Small Cells + 32 Macro/Micro Sectors |
| Carriers Provisioned | 10 MHz Road + 2x10 MHz Indoor | 20 MHz + 20 MHz FDD + 20 MHz TDD | 10+20 MHz Road + 20+20 MHz Indoor TDD |
| Control-Channel & Handoff Reserve | 6 CCH + 4 Emg + 3 HO ch/sector | 6 CCH + 4 Emg + 4 HO ch/sector | 6 CCH + 3 Emg + 3 HO ch/cell |
| Fibre / Tower / Power Footprint | 10 towers, 6 km fibre, ~48 kW | 10 poles, 34 km dark fibre rings, ~38 kW | 8 towers + 48 PoE++ small cells + Edge DC, ~44 kW |
| Relative Capex Rank | Lowest (1.0x) | Medium (1.35x) | Highest Initial (1.55x) |
