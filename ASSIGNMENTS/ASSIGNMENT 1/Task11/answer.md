# TASK 11 – FINALISE AND JUSTIFY THE SOLUTION (4 Marks)

**Student:** HITESH C | **Register No:** 192524005 | **Course:** ITA0302 (ITA03) – Mobile Computing
**Focus:** Selected Architecture, Practical Deployment Trade-offs, Minimum Go-Live BOM & Limitations

## 11.1 Final Selection: Solution 3 Enhanced with C-RAN Tunnel/Expressway Coordination (S3+)

We select Solution 3 (Multi-Operator Neutral-Host Indoor Small Cells + Local Airport Core Node + Macro Expressway Overlay), enhanced with a C-RAN optical RRH chain for the 2.5 km tunnel and expressway approach. S3 is backed directly by our experimental evidence: (1) At 50,000 holiday users, S3 achieves 1.153% simulated voice blocking (meeting the <=2% GoS target) vs. 30.020% for S2 and 47.174% for S1, with 21.92 ms access delay vs. 105.22 ms (S1); (2) In TC2 (3 simultaneous arrivals = 1,200 roamers), S3 achieves 97.85% 60-second attach success with 3.08% RACH collision vs. 55.61% / 46.47% for S1; (3) Adding C-RAN RRH coordination inside the tunnel guarantees 100.0% TC1 handoff success at 120 km/h.

## 11.2 Practical Deployment Comparison (Airport Operations, Power & Maintenance)

| Operational Factor | S1 (Macro + DAS) | S2 (C-RAN + RRH) | S3 (Small Cells + Local Core) |
| --- | --- | --- | --- |
| Live-Airport Installation Difficulty | High disruption: heavy 7/8" coaxial risers, optical splitters & ceiling core-drilling across active concourses. | Moderate: thin armoured fibre to RRHs, requires clean BBU air-conditioned hub room. | Low-to-Moderate: PoE++ Cat6A/fibre ceiling small cells installed gate-by-gate overnight during 01:00–04:00 curfews. |
| Power Footprint | ~48 kW (high-power macro + active DAS hubs + BDA cooling). | ~38 kW (lowest RF power, concentrated cooling in BBU hub). | ~44 kW (distributed PoE++ switches + compact Airport Edge Core UPS). |
| Maintenance Effort | High manual passive/BDA balancing; single DAS hub fault blacks out whole zone. | Low RF maintenance; all BBU blades centralized in 1 room. | Modular: swap individual ceiling pico-cell in 15 min without affecting adjacent gates; local core needs 24/7 NOC monitoring. |

## 11.3 Minimum Go-Live Equipment, Carriers & Protective Measures

- **Minimum Equipment & Carriers: **8 three-sector macro sites along the 24 km expressway (Band 8 10 MHz + Band 3 20 MHz), 4 tunnel optical RRHs (75 m portal overlap), 4 outdoor apron/cargo/fire-rescue microcells, 48 neutral-host indoor small cells (Band 40 20 MHz TDD, Day-1; Band 3/n78 CA ready for >55k expansion), redundant Local Airport Core (MME/VLR + Local UPF/PGW-U + HSS proxy) with 10 Gbps dual-route WAN backhaul to City Core.
- **Protective Measures: **Dedicated 4 Emergency Guard Channels + ARP-1 pre-emption per cell; 12-hour N+1 UPS + diesel generator at Airport Core & Tunnel portals; Access Class Barring (ACB) with AC 11–15 exemption; SON automated neighbour-relation (ANR) & eICIC.
- **Admitted Limitation: **At 100,000 concurrent holiday users without deploying the Task 5 second 20 MHz TDD carrier and 55k->100k small-cell split (48 -> 72 cells), S3's blocking rises to 23.997% (simulated) / 31.877% (calculated), and single-site airport core failure forces costly WAN rerouting (addressed in Task 12).
