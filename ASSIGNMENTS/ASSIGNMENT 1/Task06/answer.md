# TASK 6 – DESIGN HIGH-SPEED AND INTER-SWITCH HANDOFF (3 Marks)

**Student:** HITESH C | **Register No:** 192524005 | **Course:** ITA0302 (ITA03) – Mobile Computing
**Focus:** 120 km/h Bus Tunnel-Exit Inter-Controller / Inter-MSC Handoff Sequence & Failure Recovery

## 6.1 Handoff Classification & Ordered Sequence (Solution 1 Baseline)

When an airport bus travelling at v = 120 km/h (33.33 m/s) exits the last expressway macro/tunnel cell (served by Expressway BSC-A / MME-A / MSC-A) and enters the airport perimeter/terminal cell (served by Airport BSC-B / MME-B / MSC-B), the transition is classified as an Inter-Cell, Inter-Controller, Inter-MSC/MME Hard Handoff (Break-Before-Make in GSM/LTE-FDD; Mobile-Assisted Handoff — MAHO).

- **1. Measurement (MAHO): **UE/MS continuously measures serving and neighbour cell RSRP/RxLev and sends periodic/event-triggered Measurement Reports (LTE Event A3: RSRP_target > RSRP_source + 3 dB hysteresis for Time-To-Trigger TTT = 160 ms).
- **2. Trigger & Target Choice: **Source BTS/eNodeB forwards measurement report to BSC-A/MME-A; controller confirms target cell lies in BSC-B/MSC-B's Location/Tracking Area and initiates inter-switch handoff.
- **3. Resource Reservation: **MSC-A sends MAP Prepare-Handover (or MME-A sends S1-AP Handover Required -> S10 Forward Relocation Request) to MSC-B/MME-B, which instructs Target eNodeB/BSC-B to reserve a TCH/PRB slot, C-RNTI, and dedicated RACH preamble.
- **4. Switching: **Target returns Handover Request Ack; Source sends RRC Connection Reconfiguration / Handover Command to UE. UE tunes to target frequency, transmits RACH preamble, and exchanges RRC Reconfiguration Complete.
- **5. Path Switch & Release: **Target MME-B/MSC-B switches the SGW/PGW (or voice trunk) bearer path to the target cell and sends Release Resources to Source BSC-A/eNodeB-A.

## 6.2 Hard vs. Soft vs. Mobile-Assisted Handoff Trade-offs

Hard Handoff (LTE/GSM): Uses one radio link at a time (low baseband overhead), but incurs a 30–60 ms break and higher drop risk if the HO Command fails during rapid tunnel-exit shadowing. Soft Handoff (CDMA/WCDMA): Dual active links (Make-Before-Break) eliminate drops at cell edges (~2x forward/reverse link & controller load) but is unavailable across different frequencies/inter-MSC hard boundaries. MAHO offloads measurement to the UE every 100–480 ms, keeping uplink signalling light while enabling proactive target ranking.

## 6.3 Dwell Time Calculation, Success Trace vs. Failure & Recovery

At v = 120 km/h = 33.33 m/s:

• Successful Case (Expanded Overlap Zone = 75 m, S2/S3 or tuned S1): Dwell time t_dwell = 75 m / 33.33 m/s = 2.25 s. With TTT = 0.16 s + measurement/core signalling = 0.85 s (S2) to 1.15 s (S3), t_exec < t_dwell by >1.10 s margin -> Handoff succeeds reliably (100% in TC1 simulation).

• Failed Case (Unassisted Tunnel Exit Overlap = 35 m–55 m in congested S1): For 35 m sharp tunnel-exit portal drop, t_dwell = 35 m / 33.33 m/s = 1.05 s (and 55 m gives 1.65 s). Under 50k holiday load, S1's inter-BSC/city-MSC reservation takes t_exec = 1.47 s (or >1.65 s during peak bursts). The UE loses serving signal (-18 dB diffraction drop outside tunnel mouth) before the HO Command arrives, triggering Radio Link Failure (T310 expiry) -> 30.7% failure rate observed in TC1 (69.3% success).

• Recovery Action: UE immediately initiates RRC Connection Re-establishment (timer T311) on the strongest airport perimeter cell, sending C-RNTI + shortMAC-I; target cell fetches UE context over S1/X2 (or falls back to new NAS Service Request) within 350–600 ms, while permanent fix extends tunnel leaky-feeder 100 m past the portal to guarantee t_dwell >= 3.0 s.

## 6.4 Handoff Control Pseudocode (Course Convention)

```text
PROCEDURE Inter_Switch_Handoff_120kmh(UE, Src_eNB, Src_MME, Tgt_MME, Tgt_eNB):
  WHILE UE.state == CONNECTED DO
    UE.Measure(RSRP_src, RSRP_tgt)
    IF (RSRP_tgt > RSRP_src + Hyst_3dB) FOR (TTT == 160 ms) THEN
      SEND MeasurementReport(UE -> Src_eNB -> Src_MME)
      IF Tgt_eNB NOT IN Src_MME.Area THEN
        SEND S10_Forward_Relocation_Req(Src_MME -> Tgt_MME, UE_Context)
        Tgt_MME.Reserve_Resources(Tgt_eNB, PRB_Alloc, Ded_Preamble)
        IF Dwell_Time_Remaining > Exec_Latency THEN
          SEND HO_Command(Tgt_MME -> Src_MME -> Src_eNB -> UE)
          UE.Sync_RACH(Tgt_eNB); SEND HO_Complete(UE -> Tgt_eNB)
          Tgt_MME.Switch_Bearer_Path(SGW); Src_MME.Release(Src_eNB)
          RETURN HANDOFF_SUCCESS
        ELSE
          /* Dwell time exhausted at 120 km/h tunnel exit -> RLF */
          UE.Trigger_RLF_Timer(T310); UE.Cell_Reselect(Tgt_eNB)
          UE.RRC_Reestablishment(T311, shortMAC_I)
          RETURN RECOVERED_VIA_REESTABLISHMENT
        END IF
      END IF
    END IF
  END WHILE
END PROCEDURE
```

## Embedded Diagrams & Plots

- `Supporting_Files/fig_handoff_task6.png` — Figure 6.1: Message Sequence Chart for Successful & Failed Inter-Controller/Inter-MSC Handoff at 120 km/h Tunnel Exit
