# ITA0302 (ITA03) – Mobile Computing | Assignment 1 (CO1)

- **Student:** HITESH C
- **Register Number:** 192524005
- **Course:** ITA0302 (ITA03) – Mobile Computing
- **Assignment Title:** Engineer a Multi-Layer Cellular Solution for an International Airport and its High-Speed Expressway Corridor
- **Repository Target Path:** `ASSIGNMENTS/ASSIGNMENT 1`

## Directory Structure

- `Report/`: Consolidated submission report (`ITA0302_Assignment_1_Report_Hitesh_C.docx` and `.pdf`).
- `Task01/` through `Task12/`: Per-task folders, each containing:
  - `answer.md`: Full technical response for that task.
  - `Report/ITA0302_TaskXX_Report.docx` & `.pdf`: Standalone formatted task report.
  - `Supporting_Files/`: Task-specific diagrams, plots, CSV calculations, and `Evidence_Status.md`.
- `Supporting_Files/Source_Code/`: Reproducible R 4.6.2 simulator (`sim_airport_corridor.R`) and diagram generator (`generate_diagrams.R`).
- `Supporting_Files/Simulation_Outputs/`: Exact CSV tables and `execution_transcript.txt` (seed `192524005`).
- `Supporting_Files/Plots/`: 300-DPI technical architecture diagrams and performance charts.

## Reproducibility

```powershell
Rscript Supporting_Files/Source_Code/sim_airport_corridor.R
Rscript Supporting_Files/Source_Code/generate_diagrams.R
```
