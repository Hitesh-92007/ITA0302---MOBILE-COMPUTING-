# TASK 8 – SET UP THE EVALUATION EXPERIMENT (4 Marks)

**Student:** HITESH C | **Register No:** 192524005 | **Course:** ITA0302 (ITA03) – Mobile Computing
**Focus:** Reproducible R 4.6.2 Discrete-Time & Monte Carlo Simulation Setup & Test Cases

## 8.1 Simulation Platform, Simplifications & Configuration

Platform: R version 4.6.2 (2026-10-29) running Supporting_Files/Source_Code/sim_airport_corridor.R with deterministic seed set.seed(192524005). Exact analytical Erlang-B calculations and 300-tick (12 s/tick = 3,600 s busy hour) discrete-time Poisson call/roamer simulations were executed for all 3 architectures across U = 5,000, 20,000, 50,000, and 100,000 concurrent users under the identical flight burst schedule (flight arrival burst every 9 ticks = 33–35 flights/hr) and spatial split (75% airport / 25% expressway).

Explicit Radio Simplifications: (1) Small-scale Rayleigh/Rician multipath fading is abstracted into a normal shadow/SINR variance term rather than symbol-level channel estimation; (2) AMC (adaptive modulation) is approximated via sector throughput vs. channel-utilization degradation rather than per-TTI subband CQI feedback; (3) Co-channel interference is aggregated via effective first-tier SINR and utilization load factors.

## 8.2 Dedicated Test Cases Executed (TC1, TC2, TC3)

| Test Case | Scenario & Parameters | Observed Key Results (Simulated) |
| --- | --- | --- |
| TC1: Expressway Tunnel @ 120 km/h | 1,000 vehicle trials at v = 33.33 m/s exiting the 2.5 km tunnel at 50k holiday load (overlap: S1 = 55 m, S2 = 80 m, S3 = 75 m). | S1: t_dwell = 1.65 s, t_HO = 1.470 s, SINR = 11.21 dB -> 69.3% HO success. S2: t_dwell = 2.40 s, t_HO = 1.317 s, SINR = 16.79 dB -> 100.0%. S3: t_dwell = 2.25 s, t_HO = 1.149 s, SINR = 14.54 dB -> 100.0%. |
| TC2: Boarding Gate Roamer Burst | 1 flight (400 roamers, 18.7 RACH/s) and 3 simultaneous arrivals (1,200 roamers, 56.0 RACH/s) within a 30 s power-on window. | At 1,200 roamers -> S1: 46.47% RACH collision, 1,535.0 ms reg delay, 55.61% 60s attach. S2: 12.97% RACH, 1,527.0 ms reg delay, 81.38% attach. S3: 3.08% RACH, 236.2 ms reg delay, 97.85% attach. |
| TC3: Single RF Unit Outage (50k) | 1,500-tick CRN evaluation at 50k users with 1 DAS antenna/sector (S1), 1 indoor RRH (S2), or 1 hotspot small cell (S3) failed. | Blocking rises: S1 (48.10% -> 57.25%), S2 (30.35% -> 34.84%), S3 (1.80% -> 5.48%). Throughput drops: S1 -8.38%, S2 -4.59%, S3 -11.47% (remains highest at 0.494 Mbps). |

## Embedded Diagrams & Plots

- `Supporting_Files/fig4_task8_test_cases.png` — Figure 8.1: Simulated Task 8 Test Case Results — (a) TC2 Boarding Gate Roamer Storm & (b) TC3 Single-Unit Outage Impact
