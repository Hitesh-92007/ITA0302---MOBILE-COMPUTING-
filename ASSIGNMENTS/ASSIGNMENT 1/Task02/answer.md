# TASK 2 – PINPOINT THE CAPACITY-LIMITING ELEMENT (2 Marks)

**Student:** HITESH C | **Register No:** 192524005 | **Course:** ITA0302 (ITA03) – Mobile Computing
**Focus:** First-to-Saturate Bottlenecks Under 400-Passenger Arrival Bursts & Holiday Scaling

## 2.1 Primary Capacity-Limiting Element per Solution

| Solution | First Element to Saturate | Cause-and-Effect Mechanism |
| --- | --- | --- |
| S1 (Macro + Indoor DAS) | Indoor DAS Baseband Sector Pool & PRACH Contention Buffer (shared across 30 antennas in 4 zones) | Because passive/active DAS simulcasts the same baseband sector across an entire hall or gate concourse, all users in that concourse contend on one cell's 64 PRACH preambles and 96 traffic channel equivalents (TCE). |
| S2 (C-RAN BBU Hub + RRH) | CPRI/eCPRI Fibre Fronthaul Rings (40 Gbps aggregate) & Central BBU Control-Plane DSP | CPRI carries raw oversampled I/Q waveforms (~16x user bit rate). Under simultaneous peak gates + 24 HD CCTV uplinks (96 Mbps) + massive RRC connection setups, fronthaul frames and central BBU RRC queues saturate before outdoor RRH RF power. |
| S3 (Neutral Small Cells + Local Core) | Local Airport MME/VLR + Home-PLMN IPX/S6a Signalling Processor (Authentication & Location Update Queue) | With 48 indoor small cells, air-interface RF/PRACH capacity is abundant (1,600 preambles/s across gates). However, simultaneous inbound roamer Attach/Auth vectors must traverse the local MME/VLR and S6a/MAP link to foreign HPLMNs, saturating the control-plane registration queue first. |

## 2.2 Behaviour During 400-Passenger Arrival Burst & 5,000 -> 100,000 Growth

When one wide-body aircraft lands and 400 passengers (70% international roamers) switch phones off airplane mode within 30 s at one boarding gate, they generate 18.7 RACH attempts/s and ~112 control-plane Attach/Auth/Location-Update messages/s:

1. Under S1, all 400 passengers hit a single DAS baseband sector simultaneously. Our Task 8 simulation (TC2) records 18.81% RACH collision probability and 1,535.0 ms registration queue delay even for 1 flight; at 3 simultaneous arrivals (1,200 roamers), RACH collision spikes to 46.47% and 60-second attach success drops to 55.61%.

2. Under S2, the gate cluster spans 3 RRHs (RACH collision stays low at 4.52% for 1 flight, 12.97% for 3 flights), but all baseband signalling converges on the BBU hub and traverses the 30 km WAN link to the city core MME/VLR—driving registration delay from 371.1 ms (1 flight) to 1,527.0 ms (3 flights) and saturating the 40 Gbps fronthaul above 50,000 concurrent users.

3. Under S3, 8 small cells share the gate concourse (RACH collision only 1.04% for 1 flight, 3.08% for 3 flights) and local core MME/VLR handles local context fast (80.3 ms for 1 flight, 236.2 ms for 3 flights), maintaining 97.85% attach success within 60 s. Across 5,000 -> 20,000 -> 50,000 -> 100,000 users, S1's DAS sector pool saturates first at ~20,000 users (0.86% -> 39.77% blocking at 50k), S2's C-RAN fronthaul/BBU saturates around ~50,000 users (25.55% blocking), while S3 stays below 2% blocking through 50,000 users (1.73% calculated / 1.15% simulated) before reaching cell exhaustion between 65,000 and 100,000 users.
