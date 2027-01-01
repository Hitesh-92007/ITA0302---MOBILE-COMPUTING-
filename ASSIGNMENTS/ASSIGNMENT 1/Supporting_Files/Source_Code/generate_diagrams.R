# Generate High-Resolution Architecture, Handoff, Protocol, and Resilience Diagrams
# Student: HITESH C | Register No: 192524005 | Course: ITA0302 (ITA03)

library(grid)

base_dir <- "C:/Users/Hitesh/.gemini/antigravity/scratch/ITA0302_Assignment_1_Hitesh_C"
plot_dir <- file.path(base_dir, "Supporting_Files", "Plots")
dir.create(plot_dir, recursive = TRUE, showWarnings = FALSE)

draw_box <- function(x, y, w, h, label, fill = "#EBF5FB", border = "#1B4F72",
                     text_col = "#1B2631", cex = 0.78, bold = TRUE, lwd = 1.6) {
  grid.roundrect(x = unit(x, "npc"), y = unit(y, "npc"),
                 width = unit(w, "npc"), height = unit(h, "npc"),
                 r = unit(0.08, "inches"),
                 gp = gpar(fill = fill, col = border, lwd = lwd))
  grid.text(label, x = unit(x, "npc"), y = unit(y, "npc"),
            gp = gpar(col = text_col, fontsize = 10 * cex,
                      fontface = ifelse(bold, "bold", "plain"), lineheight = 1.15))
}

draw_arrow <- function(x1, y1, x2, y2, col = "#2C3E50", lwd = 1.4, lty = 1, label = NULL, lx = NULL, ly = NULL, cex = 0.7) {
  grid.lines(x = unit(c(x1, x2), "npc"), y = unit(c(y1, y2), "npc"),
             arrow = arrow(length = unit(0.08, "inches"), type = "closed"),
             gp = gpar(col = col, fill = col, lwd = lwd, lty = lty))
  if (!is.null(label)) {
    tx <- ifelse(is.null(lx), (x1 + x2) / 2, lx)
    ty <- ifelse(is.null(ly), (y1 + y2) / 2 + 0.018, ly)
    grid.text(label, x = unit(tx, "npc"), y = unit(ty, "npc"),
              gp = gpar(col = col, fontsize = 9 * cex, fontface = "bold"))
  }
}

# ------------------------------------------------------------------------------
# DIAGRAM 1: TASK 1 - THREE ARCHITECTURAL SOLUTIONS + PLMN BOUNDARY
# ------------------------------------------------------------------------------
png(file.path(plot_dir, "fig_arch_task1.png"), width = 2600, height = 1650, res = 240)
grid.newpage()
grid.rect(gp = gpar(fill = "white", col = NA))
grid.text("Task 1: Multi-Layer Cellular Architectures (Airport + 24 km Expressway + 2.5 km Tunnel)",
          x = 0.5, y = 0.965, gp = gpar(fontsize = 13.5, fontface = "bold", col = "#1B4F72"))

# Three horizontal swimlanes for S1, S2, S3
lanes <- list(
  list(y = 0.76, title = "S1: Roadside Macrocells + Indoor DAS + City Core", col = "#C0392B", bg = "#FDEDEC"),
  list(y = 0.47, title = "S2: Centralised RAN (Airport BBU Hub + RRHs) + City Core", col = "#2471A3", bg = "#EBF5FB"),
  list(y = 0.18, title = "S3: Neutral-Host Small Cells + Local Airport Core + Macro Overlay", col = "#1E8449", bg = "#EAFAF1")
)

for (ln in lanes) {
  grid.roundrect(x = 0.5, y = ln$y, width = 0.96, height = 0.25,
                 r = unit(0.06, "inches"),
                 gp = gpar(fill = ln$bg, col = ln$col, lwd = 1.4, alpha = 0.45))
  grid.text(ln$title, x = 0.035, y = ln$y + 0.102, just = "left",
            gp = gpar(fontsize = 10, fontface = "bold", col = ln$col))
}

# PLMN Boundary dashed vertical line on right
grid.lines(x = c(0.845, 0.845), y = c(0.04, 0.93), gp = gpar(col = "#7D3C98", lwd = 2, lty = 2))
grid.text("PLMN BOUNDARY\n(IPX / Roaming / PSTN)", x = 0.845, y = 0.935,
          gp = gpar(fontsize = 8.5, fontface = "bold", col = "#7D3C98"))

# S1 Nodes (y = 0.74)
draw_box(0.09, 0.74, 0.12, 0.13, "MS / UE\n(120 km/h Bus,\nGates, IoT Tags)", fill = "white", border = "#C0392B", cex = 0.74)
draw_box(0.27, 0.74, 0.16, 0.13, "RF Layer (S1)\nRoad Macros (N=4)\nTunnel Leaky Cable\n30 Indoor DAS Units", fill = "#FADBD8", border = "#C0392B", cex = 0.72)
draw_box(0.47, 0.74, 0.16, 0.13, "BSS / RAN (S1)\nTower BBU/BSC +\nTerminal DAS Hotel\n(4 RF Sectors)", fill = "#FADBD8", border = "#C0392B", cex = 0.72)
draw_box(0.68, 0.74, 0.18, 0.13, "City Core (30 km)\nMSC/VLR, HLR/HSS\nMME, AuC/EIR\nSGW / PGW", fill = "#F5B7B1", border = "#922B21", cex = 0.72)
draw_box(0.92, 0.74, 0.11, 0.13, "PSTN / Internet\n& Home PLMN\n(GMSC/IPX)", fill = "#F4ECF7", border = "#7D3C98", cex = 0.72)

draw_arrow(0.15, 0.74, 0.19, 0.74, "#922B21", label = "Uu/Um", ly = 0.775, cex = 0.65)
draw_arrow(0.35, 0.74, 0.39, 0.74, "#922B21", label = "Coax/Opt", ly = 0.775, cex = 0.65)
draw_arrow(0.55, 0.74, 0.59, 0.74, "#922B21", label = "S1 / A", ly = 0.775, cex = 0.65)
draw_arrow(0.77, 0.74, 0.865, 0.74, "#7D3C98", label = "SGi/SS7", ly = 0.775, cex = 0.65)

# S2 Nodes (y = 0.45)
draw_box(0.09, 0.45, 0.12, 0.13, "MS / UE\n(Tunnel, Gates,\nCCTV, Roamers)", fill = "white", border = "#2471A3", cex = 0.74)
draw_box(0.27, 0.45, 0.16, 0.13, "RF Layer (S2)\n52 Fibre RRHs\n(30 Road, 4 Tunnel,\n12 Indoor, 6 Apron)", fill = "#D6EAF8", border = "#2471A3", cex = 0.72)
draw_box(0.47, 0.45, 0.16, 0.13, "Airport BBU Hub\nCentralised BBU Pool\nCoMP / eICIC\n(4x10G CPRI Ring)", fill = "#AED6F1", border = "#1B4F72", cex = 0.72)
draw_box(0.68, 0.45, 0.18, 0.13, "City Core (30 km)\nMSC/VLR, HLR/HSS\nMME, AuC/EIR\nSGW / PGW (DWDM)", fill = "#AED6F1", border = "#1B4F72", cex = 0.72)
draw_box(0.92, 0.45, 0.11, 0.13, "PSTN / Internet\n& Home PLMN\n(GMSC/IPX)", fill = "#F4ECF7", border = "#7D3C98", cex = 0.72)

draw_arrow(0.15, 0.45, 0.19, 0.45, "#1B4F72", label = "Uu", ly = 0.485, cex = 0.65)
draw_arrow(0.35, 0.45, 0.39, 0.45, "#1B4F72", label = "CPRI", ly = 0.485, cex = 0.65)
draw_arrow(0.55, 0.45, 0.59, 0.45, "#1B4F72", label = "S1-MME/U", ly = 0.485, cex = 0.65)
draw_arrow(0.77, 0.45, 0.865, 0.45, "#7D3C98", label = "SGi/MAP", ly = 0.485, cex = 0.65)

# S3 Nodes (y = 0.16)
draw_box(0.09, 0.16, 0.12, 0.13, "MS / UE\n(Multi-Operator\nRoamers, Bus)", fill = "white", border = "#1E8449", cex = 0.74)
draw_box(0.27, 0.16, 0.16, 0.13, "RF Layer (S3)\n48 Neutral Small Cells\n24 Road Macro (N=3)\n4 Tunnel + 4 Apron", fill = "#D4EFDF", border = "#1E8449", cex = 0.72)
draw_box(0.47, 0.16, 0.16, 0.13, "RAN + Edge GW\nSmall-Cell SeGW/HeNB\nMacro eNodeBs\n(X2 / Local Eth)", fill = "#D4EFDF", border = "#1E8449", cex = 0.72)
draw_box(0.68, 0.16, 0.18, 0.13, "Local Airport Core\nLocal MSC/VLR, MME\nUPF/PGW-U Breakout\nHLR/HSS Proxy + AuC", fill = "#A9DFBF", border = "#145A32", cex = 0.72)
draw_box(0.92, 0.16, 0.11, 0.13, "PSTN / Internet\nCity Core Sync\n& HPLMN (IPX)", fill = "#F4ECF7", border = "#7D3C98", cex = 0.72)

draw_arrow(0.15, 0.16, 0.19, 0.16, "#145A32", label = "Uu", ly = 0.195, cex = 0.65)
draw_arrow(0.35, 0.16, 0.39, 0.16, "#145A32", label = "IP/Eth", ly = 0.195, cex = 0.65)
draw_arrow(0.55, 0.16, 0.59, 0.16, "#145A32", label = "Local S1", ly = 0.195, cex = 0.65)
draw_arrow(0.77, 0.16, 0.865, 0.16, "#7D3C98", label = "S6a/SGi", ly = 0.195, cex = 0.65)
dev.off()

# ------------------------------------------------------------------------------
# DIAGRAM 2: TASK 6 - HIGH-SPEED INTER-CONTROLLER / INTER-MSC HANDOFF MSC
# ------------------------------------------------------------------------------
png(file.path(plot_dir, "fig_handoff_task6.png"), width = 2500, height = 1600, res = 240)
grid.newpage()
grid.rect(gp = gpar(fill = "white", col = NA))
grid.text("Task 6: Inter-Controller & Inter-MSC/MME Handoff at 120 km/h (Tunnel Exit -> Airport Cell)",
          x = 0.5, y = 0.965, gp = gpar(fontsize = 13, fontface = "bold", col = "#1B4F72"))

# Lifelines
actors <- c("MS / Bus UE\n(120 km/h)", "Source Cell\n(Expwy BTS/eNB)", "Source Ctrl/Core\n(BSC-A / MME-A)",
            "Target Ctrl/Core\n(BSC-B / MME-B)", "Target Cell\n(Airport Cell)")
ax <- c(0.11, 0.30, 0.50, 0.70, 0.89)
for (i in seq_along(actors)) {
  draw_box(ax[i], 0.89, 0.15, 0.065, actors[i], fill = "#EBF5FB", border = "#1B4F72", cex = 0.76)
  grid.lines(x = c(ax[i], ax[i]), y = c(0.06, 0.855), gp = gpar(col = "#7F8C8D", lwd = 1.3, lty = 2))
}

# Success Region
grid.roundrect(x = 0.5, y = 0.635, width = 0.94, height = 0.40, r = unit(0.05, "inches"),
               gp = gpar(fill = "#EAFAF1", col = "#1E8449", lwd = 1.2, alpha = 0.5))
grid.text("CASE A: SUCCESSFUL INTER-MSC/MME HANDOFF (Overlap >= 75 m, t_dwell = 2.25 s > t_exec = 0.85 s)",
          x = 0.04, y = 0.82, just = "left", gp = gpar(fontsize = 9, fontface = "bold", col = "#1E8449"))

msgs <- list(
  list(x1=0.11, x2=0.30, y=0.78, lbl="1. Measurement Report (A3 Event: RSRP_tgt > RSRP_src + 3dB)", col="#1B4F72"),
  list(x1=0.30, x2=0.50, y=0.73, lbl="2. HO Required / Target Cell ID Selection", col="#1B4F72"),
  list(x1=0.50, x2=0.70, y=0.68, lbl="3. MAP Prepare HO / S1 Forward Relocation Req", col="#2471A3"),
  list(x1=0.70, x2=0.89, y=0.63, lbl="4. HO Request (Reserve TCH/PRB & C-RNTI)", col="#2471A3"),
  list(x1=0.89, x2=0.70, y=0.585, lbl="5. HO Request Ack + Target Cipher/Timing Info", col="#1E8449"),
  list(x1=0.70, x2=0.50, y=0.54, lbl="6. Forward Relocation Resp (HO Command Ready)", col="#1E8449"),
  list(x1=0.50, x2=0.11, y=0.495, lbl="7. RRC Reconfiguration / HO Command -> RACH Sync on Target", col="#145A32"),
  list(x1=0.11, x2=0.89, y=0.455, lbl="8. HO Complete + Bearer Switch + Source Resource Release", col="#145A32")
)
for (m in msgs) {
  draw_arrow(m$x1, m$y, m$x2, m$y, col = m$col, lwd = 1.5, label = m$lbl, lx = (m$x1 + m$x2)/2, ly = m$y + 0.016, cex = 0.72)
}

# Failure Region
grid.roundrect(x = 0.5, y = 0.23, width = 0.94, height = 0.31, r = unit(0.05, "inches"),
               gp = gpar(fill = "#FDEDEC", col = "#C0392B", lwd = 1.2, alpha = 0.5))
grid.text("CASE B: TUNNEL EXIT FAILURE (Short Overlap 35 m @ 120 km/h -> t_dwell = 1.05 s < t_exec = 1.48 s)",
          x = 0.04, y = 0.365, just = "left", gp = gpar(fontsize = 9, fontface = "bold", col = "#C0392B"))

fmsgs <- list(
  list(x1=0.11, x2=0.30, y=0.32, lbl="1. Tunnel Exit Sharp Drop (-18 dB in 0.8 s) -> Meas Report Delayed", col="#C0392B"),
  list(x1=0.30, x2=0.70, y=0.265, lbl="2. Core Reservation Still In-Flight Across City MSC/MME Link", col="#C0392B"),
  list(x1=0.11, x2=0.30, y=0.21, lbl="3. RLF (Timer T310 Expiry) Before HO Command Arrives -> Call Drop Risk!", col="#922B21"),
  list(x1=0.11, x2=0.89, y=0.14, lbl="4. RECOVERY: RRC Connection Re-establishment (T311) + Target Cell Reselection", col="#1E8449")
)
for (m in fmsgs) {
  draw_arrow(m$x1, m$y, m$x2, m$y, col = m$col, lwd = 1.5, label = m$lbl, lx = (m$x1 + m$x2)/2, ly = m$y + 0.017, cex = 0.72)
}
dev.off()

# ------------------------------------------------------------------------------
# DIAGRAM 3: TASK 7 - PROTOCOL STACK & LOGICAL CHANNELS + EMERGENCY/ROAMING FLOW
# ------------------------------------------------------------------------------
png(file.path(plot_dir, "fig_protocol_task7.png"), width = 2500, height = 1600, res = 240)
grid.newpage()
grid.rect(gp = gpar(fill = "white", col = NA))
grid.text("Task 7: Radio Protocol Stack (Uu / S1-MME / S6a / MAP), Logical Channels & Emergency Call Flow",
          x = 0.5, y = 0.965, gp = gpar(fontsize = 13, fontface = "bold", col = "#1B4F72"))

# Left Panel: Protocol Stack across Uu, S1-MME, S6a
grid.roundrect(x = 0.27, y = 0.50, width = 0.48, height = 0.84, r = unit(0.05, "inches"),
               gp = gpar(fill = "#F8F9F9", col = "#2471A3", lwd = 1.4))
grid.text("(A) Control-Plane Protocol Stack (LTE-A / Inter-PLMN)", x = 0.27, y = 0.895,
          gp = gpar(fontsize = 10, fontface = "bold", col = "#2471A3"))

cols_x <- c(0.11, 0.23, 0.35, 0.45)
draw_box(cols_x[1], 0.83, 0.10, 0.05, "UE / MS", fill="#D6EAF8", border="#1B4F72", cex=0.75)
draw_box(cols_x[2], 0.83, 0.10, 0.05, "eNodeB / BTS", fill="#D6EAF8", border="#1B4F72", cex=0.75)
draw_box(cols_x[3], 0.83, 0.10, 0.05, "MME / VLR", fill="#D6EAF8", border="#1B4F72", cex=0.75)
draw_box(cols_x[4], 0.83, 0.09, 0.05, "HSS / HLR", fill="#F4ECF7", border="#7D3C98", cex=0.75)

# Layers
draw_box(cols_x[1], 0.74, 0.095, 0.055, "NAS (EMM/ESM)", fill="#AED6F1", cex=0.68)
draw_box(cols_x[3], 0.74, 0.095, 0.055, "NAS / S6a", fill="#AED6F1", cex=0.68)
draw_box(cols_x[4], 0.74, 0.085, 0.055, "Diameter S6a\n(MAP)", fill="#E8DAEF", border="#7D3C98", cex=0.65)

draw_box(cols_x[1], 0.65, 0.095, 0.055, "RRC", fill="#D4EFDF", border="#1E8449", cex=0.7)
draw_box(cols_x[2], 0.65, 0.095, 0.055, "RRC | S1-AP", fill="#D4EFDF", border="#1E8449", cex=0.68)
draw_box(cols_x[3], 0.65, 0.095, 0.055, "S1-AP", fill="#D4EFDF", border="#1E8449", cex=0.7)
draw_box(cols_x[4], 0.65, 0.085, 0.055, "SCTP / TCP", fill="#E8DAEF", border="#7D3C98", cex=0.68)

draw_box(cols_x[1], 0.56, 0.095, 0.055, "PDCP / RLC", fill="#FCF3CF", border="#B7950B", cex=0.68)
draw_box(cols_x[2], 0.56, 0.095, 0.055, "PDCP/RLC | SCTP", fill="#FCF3CF", border="#B7950B", cex=0.63)
draw_box(cols_x[3], 0.56, 0.095, 0.055, "SCTP", fill="#FCF3CF", border="#B7950B", cex=0.7)
draw_box(cols_x[4], 0.56, 0.085, 0.055, "IP", fill="#E8DAEF", border="#7D3C98", cex=0.7)

draw_box(cols_x[1], 0.47, 0.095, 0.055, "MAC", fill="#FADBD8", border="#C0392B", cex=0.7)
draw_box(cols_x[2], 0.47, 0.095, 0.055, "MAC | IP", fill="#FADBD8", border="#C0392B", cex=0.68)
draw_box(cols_x[3], 0.47, 0.095, 0.055, "IP", fill="#FADBD8", border="#C0392B", cex=0.7)

draw_box(cols_x[1], 0.38, 0.095, 0.055, "OFDMA PHY", fill="#EBEDEF", border="#2C3E50", cex=0.68)
draw_box(cols_x[2], 0.38, 0.095, 0.055, "PHY | L1/L2", fill="#EBEDEF", border="#2C3E50", cex=0.68)
draw_box(cols_x[3], 0.38, 0.095, 0.055, "L1 / L2 Fibre", fill="#EBEDEF", border="#2C3E50", cex=0.68)

grid.text("<- Uu (Air) ->   <- S1-MME ->   <- S6a/IPX ->", x = 0.28, y = 0.31,
          gp = gpar(fontsize = 8.5, fontface = "bold", col = "#1B4F72"))

# Logical channels summary box
draw_box(0.27, 0.18, 0.44, 0.18,
         "Logical Channels Mapped to Transport/Physical:\n- Broadcast: BCCH -> BCH/DL-SCH (PBCH/PDSCH)\n- Paging: PCCH -> PCH (PDSCH) | Random Access: PRACH\n- Dedicated Control: CCCH / DCCH (SRB0/1/2)\n- Traffic: DTCH (VoLTE QCI-1 / Emergency ARP-1 / Data QCI-9)",
         fill = "#EBF5FB", border = "#1B4F72", cex = 0.72, bold = FALSE)

# Right Panel: Emergency Call + Roamer PLMN Registration Sequence
grid.roundrect(x = 0.75, y = 0.50, width = 0.44, height = 0.84, r = unit(0.05, "inches"),
               gp = gpar(fill = "#F8F9F9", col = "#1E8449", lwd = 1.4))
grid.text("(B) Boarding-Gate Emergency Call & Roamer PLMN Flow", x = 0.75, y = 0.895,
          gp = gpar(fontsize = 10, fontface = "bold", col = "#1E8449"))

steps_t7 <- c(
  "1. PLMN Selection: Roamer scans BCCH/SIB1 (MCC/MNC),\n    picks preferred VPLMN -> PRACH Preamble + RRC Conn Req",
  "2. VPLMN Registration: Attach/TAU -> Local MME/VLR\n    queries Home HSS/HLR (S6a/MAP via IPX) for AuC vectors",
  "3. Mutual Auth & EIR Check: AKA Auth + Ciphering + IMEI\n    verification; VLR/MME allocates TMSI/GUTI",
  "4. MO Emergency Call (112/911): UE sends RRC Conn Req\n    with cause='emergency' (bypasses ACB barring!)",
  "5. Priority Bearer Setup: S1-AP Initial UE Msg -> MME\n    assigns QCI-1 / ARP-1 (pre-emption enabled) via eNodeB",
  "6. Gateway Routing: SGW/PGW -> Local IMS/P-CSCF or\n    MSC/GMSC -> PSTN PSAP (Emergency Dispatch)"
)
ys <- seq(0.80, 0.22, length.out = 6)
for (i in seq_along(steps_t7)) {
  draw_box(0.75, ys[i], 0.40, 0.082, steps_t7[i],
           fill = ifelse(i >= 4, "#FDEDEC", "#EAFAF1"),
           border = ifelse(i >= 4, "#C0392B", "#1E8449"), cex = 0.70, bold = FALSE)
  if (i < 6) draw_arrow(0.75, ys[i] - 0.043, 0.75, ys[i+1] + 0.043, col = "#2C3E50", lwd = 1.3)
}
dev.off()

# ------------------------------------------------------------------------------
# DIAGRAM 4: TASK 12C - REVISED RESILIENT ARCHITECTURE (FOG + CORE OUTAGE)
# ------------------------------------------------------------------------------
png(file.path(plot_dir, "fig_task12_arch.png"), width = 2500, height = 1450, res = 240)
grid.newpage()
grid.rect(gp = gpar(fill = "white", col = NA))
grid.text("Task 12C: Revised Resilient Architecture (Decision: MODIFY + PARTIAL REDESIGN for Geo-Survival)",
          x = 0.5, y = 0.96, gp = gpar(fontsize = 13, fontface = "bold", col = "#1B4F72"))

draw_box(0.14, 0.62, 0.22, 0.34,
         "Int'l Terminal (25,000 Stranded)\n- 28 Existing Small Cells\n+ 12 Portable Surge Pico-Cells\n  (= 40 Cells, 2nd TDD Carrier)\n- 8 Emergency Guard Ch/Cell\n- ACB Class 0-9 Barred for\n  Bulk Video (AC 11-15 Exempt)\n- VoWiFi Offload (-35% Load)",
         fill = "#EAFAF1", border = "#1E8449", cex = 0.74)

draw_box(0.43, 0.62, 0.22, 0.34,
         "RAN & Edge Survival Layer\n- Small-Cell SeGW + Macro eNB\n- S1-Flex (Multi-MME Pool)\n- Local MEC/UPF-L Breakout\n  (Keeps Gate Alerts, Payments\n   & CCTV Local During WAN\n   Outage)\n- TAU/T3212 Extended 12m->60m",
         fill = "#D6EAF8", border = "#2471A3", cex = 0.74)

draw_box(0.75, 0.75, 0.24, 0.18,
         "FAILED: Local Airport Core\n(MSC/VLR & MME-1 Down)\nIsolated via S1-Flex Heartbeat\nTimeout (< 1.5 s Failover)",
         fill = "#FDEDEC", border = "#C0392B", text_col = "#922B21", cex = 0.74)

draw_box(0.75, 0.45, 0.24, 0.26,
         "ACTIVE-ACTIVE GEO-POOL\n- City Metro Core (30 km, Primary\n  Backup MME-2 / MSC-2)\n- Distant Core (300 km, Tertiary)\n- Pre-Synced VLR/HSS Cache\n  (Zero Roamer Re-Auth Storm)",
         fill = "#D4EFDF", border = "#145A32", cex = 0.74)

draw_box(0.75, 0.16, 0.24, 0.16,
         "PSTN / PSAP Emergency &\nIPX Roaming Gateway\n(Direct SIP/ISUP Trunk)",
         fill = "#F4ECF7", border = "#7D3C98", cex = 0.74)

draw_arrow(0.25, 0.62, 0.32, 0.62, "#1E8449", label = "Uu (72 TCE)", ly = 0.655, cex = 0.7)
draw_arrow(0.54, 0.68, 0.63, 0.75, "#C0392B", lty = 2, label = "S1 Down", ly = 0.74, cex = 0.7)
draw_arrow(0.54, 0.56, 0.63, 0.46, "#145A32", lwd = 2.0, label = "S1-Flex Pool", ly = 0.48, cex = 0.7)
draw_arrow(0.75, 0.32, 0.75, 0.24, "#7D3C98", label = "Emergency/IPX", lx = 0.85, ly = 0.28, cex = 0.7)

draw_box(0.35, 0.16, 0.50, 0.16,
         "Quantified Improvement (Task 12D):\nBlocking drops 62.08% -> 0.75% | Setup Delay drops 2,480 ms -> 340 ms\nEmergency Success rises 61.40% -> 99.92% | Signalling drops 1,850 -> 620 msg/s",
         fill = "#FEF9E7", border = "#B7950B", cex = 0.78)
dev.off()

cat("Generated all 4 technical diagrams successfully.\n")
