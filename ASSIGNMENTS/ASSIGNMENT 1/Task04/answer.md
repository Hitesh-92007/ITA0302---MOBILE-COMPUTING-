# TASK 4 – NIGHT, WEEKDAY-PEAK AND HOLIDAY-RUSH CONDITIONS (4 Marks)

**Student:** HITESH C | **Register No:** 192524005 | **Course:** ITA0302 (ITA03) – Mobile Computing
**Focus:** Pre-Simulation Predictions & Underlying Radio/Network Mechanisms

## 4.1 Operating Condition Definitions

- **Night Condition (~5,000 users): **01:00–04:00 hrs; 2–4 flights/hr, sparse expressway traffic at 120 km/h, all equipment healthy, ~1,750 inbound roamers.
- **Weekday-Peak Condition (~20,000 users): **08:00–11:00 & 17:00–20:00 hrs; 20–25 flights/hr, busy commuter buses & taxis, ~7,000 roamers, 24 CCTV streams active.
- **Holiday-Rush Condition (50,000–100,000 users): **Peak holiday bank; flights landing every 2 min (30–35 flights/hr), packed departure/arrival gates, bumper-to-bumper expressway + full-speed buses, 17,500–35,000 roamers.

## 4.2 Pre-Experiment Predictions (Written Prior to Simulation)

Technical Mechanisms Behind Predictions: (1) Night: Erlang-B utilization <20% across all systems so queueing and CCI are minimal; S1 already suffers minor (~4%) tunnel-exit handoff misses due to inter-BSC hard handoff latency across the 55 m overlap at 120 km/h. (2) Weekday Peak (20k): S1's 4 terminal sectors cross 81 Erlangs (approaching their 96-channel limit), pushing blocking near 1% and raising PRACH backoff; S2 and S3 remain well below saturation. (3) Holiday Rush (50k–100k): S1 collapses from severe indoor Erlang-B overflow, PRACH collisions during clustered arrivals, and BSC/MSC queueing that stretches handoff execution past the 1.65 s tunnel-exit dwell window. S2 keeps expressway handoffs >98% via intra-BBU CoMP, but CPRI fronthaul saturation and 12-sector indoor exhaustion drive 25–55% blocking. S3 maintains <2% blocking at 50k via 48-cell spatial reuse and ~22 ms access delay via local core breakout, only saturating above 65k users.

| Condition & Metric (Predicted) | S1 (Macro + Indoor DAS) | S2 (C-RAN BBU Hub + RRH) | S3 (Small Cells + Local Core) |
| --- | --- | --- | --- |
| Night (5k): Blocking / Delay / HO Fail / TP | <0.1% / ~40 ms / ~4% / ~2.1 Mbps | 0% / ~32 ms / <1% / ~4.0 Mbps | 0% / ~20 ms / <1% / ~6.2 Mbps |
| Weekday Peak (20k): Blocking / Delay / HO Fail / TP | ~1% / ~50 ms / ~12% / ~0.55 Mbps | <0.1% / ~36 ms / ~1% / ~1.0 Mbps | 0% / ~22 ms / ~1% / ~1.55 Mbps |
| Holiday Rush (50k–100k): Blocking / Delay / HO Fail / TP | 40–65% / 120–280 ms / 35–70% / 0.1–0.2 Mbps | 25–55% / 45–65 ms / ~2% / 0.2–0.4 Mbps | 1–25% / 22–28 ms / ~1.5% / 0.3–0.6 Mbps |
