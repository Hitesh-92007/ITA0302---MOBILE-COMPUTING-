# TASK 10 – ANALYSE DISCREPANCIES (4 Marks)

**Student:** HITESH C | **Register No:** 192524005 | **Course:** ITA0302 (ITA03) – Mobile Computing
**Focus:** Task 4 Predictions vs. Task 9 Results, Mechanism Attribution & Field Validation Scope

## 10.1 Prediction (Task 4) vs. Simulation (Task 9) Comparison

| Solution & Load | Task 4 Predicted (Block / Delay / HO Fail / TP) | Task 9 Simulated (Block / Delay / HO Fail / TP) | Root Cause of Discrepancy |
| --- | --- | --- | --- |
| S1 @ 5k (Night) | <0.1% / ~40 ms / ~4% / 2.1 Mbps | 0.000% / 43.02 ms / 7.75% / 2.126 Mbps | Tunnel-exit HO failure (7.75% vs 4%) was higher than predicted because random speed/shadow jitter around the 1.65 s dwell boundary causes early RLF even at light load. |
| S1 @ 50k (Holiday) | 40–65% / 120–280 ms / 35–70% / 0.1–0.2 Mbps | 47.174% / 105.22 ms / 40.0% / 0.191 Mbps | Simulated blocking (47.17%) exceeded analytical Erlang-B (39.77%) by +7.40% because 1.45x periodic flight arrival bursts create transient overload peaks above steady-state Poisson assumptions. |
| S2 @ 50k (Holiday) | 25–55% / 45–65 ms / ~2% / 0.2–0.4 Mbps | 30.020% / 38.68 ms / 0.75% / 0.371 Mbps | Fronthaul drops during flight bursts lifted blocking from 25.55% (calc) to 30.02% (sim), while intra-BBU CoMP kept HO failure even lower (0.75%) than predicted. |
| S3 @ 100k (Peak) | 1–25% / 22–28 ms / ~1.5% / 0.3–0.6 Mbps | 23.997% / 22.82 ms / 0.75% / 0.267 Mbps | Simulated blocking (24.00%) was LOWER than analytical Erlang-B (31.88%) because the 25% expressway macro segment remained less congested than the hotspot terminal, pulling weighted simulation drops down; throughput (0.267 Mbps) was lower than calc (0.315 Mbps) due to 0.18*utilization interference penalty. |

## 10.2 Unexpected Benefit Check & Field-Test Requirements

Unexpected Benefit Check: S3's 99.0%–99.5% expressway handoff success across all loads initially appeared universally superior, but checking TC1 vs. Task 9 reveals it depends on maintaining a 75 m macro overlap zone and offloading terminal signalling to the local core so highway macro controllers stay uncongested. Conversely, in TC3 (single-unit outage), S3 exhibited the largest relative throughput percentage drop (-11.47%) inside the affected gate cluster (though still beating S1/S2 in absolute throughput, 0.494 vs. 0.175/0.353 Mbps).

Proven vs. Field-Verified Conclusions: (a) Proven by Erlang-B & simulation: S1's 4-zone DAS baseband bottleneck fails above 20k users, and local core breakout eliminates S6a/MME registration stalls during 1,200-roamer arrival bursts. (b) Requires On-Site Drive & Walk Tests: Exact 22 dB coated-glass terminal penetration loss, multi-path waveguide attenuation inside the 2.5 km cut-and-cover tunnel at 120 km/h, and inter-gate adjacent-channel leakage (ACI) across glass/steel concourses must be confirmed via physical expressway drive tests and terminal walk tests before commercial cutover.
