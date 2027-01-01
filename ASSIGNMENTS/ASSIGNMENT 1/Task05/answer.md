# TASK 5 – PLAN THE CAPACITY EXPANSION PATH (3 Marks)

**Student:** HITESH C | **Register No:** 192524005 | **Course:** ITA0302 (ITA03) – Mobile Computing
**Focus:** Phased Scaling from 5,000 to 100,000 Users & Weekday vs. Holiday Suitability

## 5.1 Phased Expansion Matrix (5,000 -> 20,000 -> 50,000 -> 100,000 Users)

| Growth Stage | S1 (Macro + DAS) Action | S2 (C-RAN) Action | S3 (Small Cells + Local Core) Action | Capacity Gain vs. Interference / Cost / HO Signalling |
| --- | --- | --- | --- | --- |
| 5k -> 20k | Add 2nd 10 MHz LTE carrier on indoor DAS sectors; enable CSFB offload. | Activate Band 1 (20 MHz) RRH carrier; enable dynamic FFR. | Zero RF expansion needed (utilization <30%); tune X2/S1 timers. | Carrier addition doubles capacity with +0 dB CCI, low CAPEX, and zero extra HO. |
| 20k -> 50k | Split DAS into 12 RF zones (requires new optical splitters & 8 new BTS shelves) + add 6-sector road macro. | Add 8 indoor RRHs + upgrade CPRI to eCPRI 25G compression + add BBU blades. | Add 2nd 20 MHz TDD carrier (Band 40) on 24 hotspot small cells; expand local MME licence. | S1 suffers major DAS rewiring cost; S2 drops fronthaul load via eCPRI; S3 doubles capacity cheaply via carrier aggregation (+1 dB ACI manageable). |
| 50k -> 100k | Replace passive DAS with active multi-band MIMO DAS (24 zones) + upgrade city MSC/MME backhaul. | Deploy 16 more terminal RRHs + 2x20 MHz CA + local edge UPF breakout. | Densify 48 -> 72 small cells (n78 3.5 GHz) + split expressway macro (8 -> 16 sites) + scale local core cluster. | Cell splitting raises capacity +50–100%, increases indoor HO signalling (+45% X2/TAU) and requires careful N=4 tuning to control adjacent-gate CCI. |

## 5.2 Weekday vs. Holiday-Peak Verdict

Normal Weekday Operation (<=20,000 users): Solution 2 (C-RAN) is optimal for normal weekdays because it satisfies 0.000%–0.001% blocking, delivers >99.5% 120 km/h expressway handoff reliability via intra-BBU coordination, avoids small-cell ceiling density CAPEX, and centralizes maintenance in a single airport BBU room.

Holiday Peaks (50,000–100,000 users): Solution 3 (Neutral-Host Small Cells + Local Core + Macro Overlay) is decisively superior during holiday rushes because 48+ indoor small cells multiply spatial reuse across packed gates (keeping 50k blocking at 1.15% vs 30.02% for S2 and 47.17% for S1) while local core breakout absorbs roamer Attach storms without saturating city WAN links.
