# TASK 7 – RADIO INTERFACE, PROTOCOL STACK AND ROAMING (4 Marks)

**Student:** HITESH C | **Register No:** 192524005 | **Course:** ITA0302 (ITA03) – Mobile Computing
**Focus:** Logical Channels, Uu/S1/S6a Protocol Stack, Emergency Call Setup & Roamer PLMN Registration

## 7.1 Logical Channels & Air/Controller/Core Protocol Stack

In our chosen OFDMA/SC-FDMA LTE-A baseline (with VoLTE & CSFB/MSC interworking), radio messages pass across Uu (Air), S1-MME/S1-U (RAN-to-Core, equivalent to Abis+A), and S6a/MAP (MME/VLR-to-HSS/HLR):

| Channel Type | Logical Channel | Transport / Physical Mapping | Role in Airport & Expressway Network |
| --- | --- | --- | --- |
| Broadcast | BCCH (Broadcast Control) | BCH -> PBCH / DL-SCH -> PDSCH | Broadcasts PLMN ID (MCC/MNC), Tracking Area Code (TAC), PRACH configuration, and Access Class Barring (ACB) parameters. |
| Paging | PCCH (Paging Control) | PCH -> PDSCH | Alerts idle UEs at boarding gates or expressway for incoming calls/SMS using DRX paging cycles. |
| Random Access | PRACH (Physical Random Access) | RACH -> PRACH (64 orthogonal preambles) | Contention-based initial uplink access when 400 arriving passengers power on or initiate calls simultaneously. |
| Dedicated Control | CCCH / DCCH (SRB0, SRB1, SRB2) | UL/DL-SCH -> PUSCH/PDSCH | Carries RRC Connection Setup, Measurement Reports (A3 handoff), NAS Attach, Authentication, and Bearer Setup. |
| Traffic | DTCH (Dedicated Traffic) | UL/DL-SCH -> PUSCH/PDSCH | Carries user voice (QCI-1 AMR-WB), emergency voice (QCI-1 / ARP-1), payment transactions (QCI-6), and terminal CCTV upload (QCI-8). |

## 7.2 Mobile-Originated Emergency Call Trace (Boarding Gate)

- **1. Channel Request: **User dials 112/911 at a packed boarding gate; UE transmits a PRACH preamble -> eNodeB/Small-Cell replies with Random Access Response (RAR, timing advance + UL grant) -> UE sends RRCConnectionRequest on CCCH with establishmentCause = 'emergency' (exempt from normal Access Class Barring).
- **2. Assignment & Signalling Connection: **Small cell assigns SRB1 via RRCConnectionSetup -> UE replies RRCConnectionSetupComplete containing NAS Extended Service Request / Attach (Emergency).
- **3. Authentication & Security: **Local MME/VLR performs expedited AKA security (note: 3GPP permits emergency calls even with unauthenticated/limited-service SIMs if HPLMN link lags) and checks IMEI against EIR if configured.
- **4. Call Setup Through Controller & Switch: **MME sends S1-AP Initial Context Setup Request with QCI-1 and ARP = 1 (pre-emption capability ON, vulnerability OFF). Small cell allocates dedicated DTCH resource blocks immediately (pre-empting low-priority video if congested).
- **5. Connection to PSAP: **Local SGW/PGW-U routes SIP INVITE (urn:service:sos) via local P-CSCF/IMS (or MSC/GMSC ISUP trunk) across the PSTN gateway to the Airport Fire-and-Rescue / Public Safety Answering Point (PSAP).

## 7.3 International Roamer PLMN Selection & Registration

When an inbound international traveller switches off airplane mode at the terminal: (1) UE scans EARFCN bands and reads SIB1/BCCH MCC+MNC; (2) PLMN Selection follows 3GPP TS 23.122 priority (Equivalent HPLMN -> User Controlled PLMN -> Operator Controlled PLMN stored on USIM -> highest RSRP VPLMN); (3) UE sends Attach Request (IMSI) over Uu/S1-MME to the Visited MME/VLR; (4) Visited MME queries the traveller's Home HSS/HLR across the PLMN boundary (IPX Diameter S6a / SS7 MAP) to obtain Authentication Vectors from AuC and subscriber QoS/roaming profile; (5) Upon mutual AKA verification, Visited VLR/MME stores the temporary GUTI/TMSI locally and sends Update Location Answer back to HLR/HSS so incoming calls/SMS can route via GMSC/IPX.

## 7.4 Overload Risks & Mitigation (Radio, Controller, Core)

| Plane / Segment | Specific Delay or Overload Risk | Engineering Mitigation |
| --- | --- | --- |
| Radio Side (Uu) | PRACH preamble collisions & PDCCH CCE exhaustion during 400-passenger wide-body arrivals (46.47% collision in S1 TC2). | Shorten PRACH periodicity (prach-ConfigIndex = 3, 1 ms), deploy multi-cell small-cell splitting, and enable smart Access Class Barring with emergency exemption. |
| Controller / RAN Side | BBU RRC state-transition storms & CPRI fronthaul congestion from 24 HD CCTV streams + 35 flights/hr. | Switch CPRI to functional-split eCPRI (reducing fronthaul 4x), offload CCTV via local terminal fibre/MEC, and extend UE inactivity timer to avoid ping-pong RRC releases. |
| Core Side (MME/VLR/HSS) | Cross-PLMN S6a/MAP round-trip latency (~300–600 ms) to distant foreign HPLMNs causing Attach queue overflow. | Deploy Local Airport MME/VLR + AuC vector pre-fetching (5-vector batches) + local UPF/PGW-U breakout so local alerts & payments avoid city WAN hairpins. |

## Embedded Diagrams & Plots

- `Supporting_Files/fig_protocol_task7.png` — Figure 7.1: LTE-A Radio Protocol Stack, Logical Channel Mapping, Boarding-Gate Emergency Call & Roamer PLMN Registration Flow
