# TASK 9 – TABULATE AND PLOT THE RESULTS (3 Marks)

**Student:** HITESH C | **Register No:** 192524005 | **Course:** ITA0302 (ITA03) – Mobile Computing
**Focus:** Calculated vs. Simulated Metrics, Saturation Knees & Multi-Load Performance Plots

## 9.1 Combined Results Table (Calculated vs. Simulated Clearly Separated)

| Users | Sol | Calc Block (%) | Sim Block (%) | Sim Access Delay (ms) | Sim HO Success (%) | Calc TP (Mbps) | Sim TP (Mbps) | Calc Util (%) | Sim Util (%) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5,000 | S1 | 0.000 | 0.000 | 43.02 | 92.25 | 2.153 | 2.126 | 17.24 | 18.87 |
| 5,000 | S2 | 0.000 | 0.000 | 34.36 | 99.25 | 4.081 | 4.056 | 11.92 | 11.89 |
| 5,000 | S3 | 0.000 | 0.000 | 21.15 | 99.00 | 6.296 | 6.301 | 7.25 | 6.62 |
| 20,000 | S1 | 0.862 | 0.550 | 46.84 | 84.50 | 0.538 | 0.503 | 68.24 | 71.89 |
| 20,000 | S2 | 0.001 | 0.000 | 35.44 | 99.75 | 1.020 | 0.967 | 47.69 | 53.25 |
| 20,000 | S3 | 0.000 | 0.000 | 21.52 | 99.00 | 1.574 | 1.513 | 28.99 | 29.11 |
| 50,000 | S1 | 39.771 | 47.174 | 105.22 | 60.00 | 0.215 | 0.191 | 88.52 | 93.50 |
| 50,000 | S2 | 25.545 | 30.020 | 38.68 | 99.25 | 0.408 | 0.371 | 81.41 | 84.44 |
| 50,000 | S3 | 1.734 | 1.153 | 21.92 | 99.50 | 0.630 | 0.557 | 71.07 | 73.40 |
| 100,000 | S1 | 61.944 | 70.039 | 296.25 | 21.00 | 0.108 | 0.094 | 97.87 | 98.85 |
| 100,000 | S2 | 49.851 | 56.765 | 54.23 | 98.75 | 0.204 | 0.181 | 90.91 | 90.17 |
| 100,000 | S3 | 31.877 | 23.997 | 22.82 | 99.25 | 0.315 | 0.267 | 94.44 | 94.56 |

## 9.2 Sharp Performance Drop (Saturation Knee) Identification

- **Solution 1 (S1) Knee = ~20,000 Concurrent Users: **At 20k users, S1 channel utilization reaches 71.89% and tunnel-exit HO drops to 84.50%; immediately above 20k, blocking rockets from 0.550% to 47.174% at 50k and access delay jumps from 46.84 ms to 296.25 ms at 100k.
- **Solution 2 (S2) Knee = ~40,000–50,000 Concurrent Users: **S2 remains near 0% blocking through 20k, but once flight bursts push CPRI fronthaul past 40 Gbps and indoor RRH sectors past 76 channels, blocking leaps to 30.020% at 50k and 56.765% at 100k.
- **Solution 3 (S3) Knee = ~55,000–65,000 Concurrent Users: **S3 holds GoS below 2% through 50k users (1.153% simulated blocking, 21.92 ms delay), only crossing saturation between 55k and 100k (23.997% blocking) when all 48 indoor small cells reach 94.56% utilization.

## Embedded Diagrams & Plots

- `Supporting_Files/fig1_blocking_vs_load.png` — Figure 9.1: Call Blocking Probability vs. Concurrent Users (Simulated vs. Erlang-B Calculated, Showing Saturation Knees)
- `Supporting_Files/fig2_throughput_and_delay.png` — Figure 9.2: (a) Per-User Data Throughput (Simulated vs. Analytical) & (b) Radio Access + Core Signalling Delay
- `Supporting_Files/fig3_handoff_and_utilization.png` — Figure 9.3: (a) 120 km/h Expressway Handoff Success Rate & (b) Average Traffic Channel Utilization
