# Continuity & Character Voice Audit: *Telemetry of a Savior*

**Status**: `Needs revision` (Draft Scene Group 1–15)
**Context Packs Checked**:
* Common Foundation (`README.md`, `CANON_INDEX.md`, `MANIFEST.md`)
* Character Voice & Quick Cards (`canon/02-heinz-schmitt.md`, `quick-reference/CHARACTER_QUICK_CARDS.md`)
* Station Geometry & Blocking (`canon/08-der-himmelskrug-station.md`, `quick-reference/STATION_BLOCKING_GUIDE.md`)
* AI Workflows (`ai-workflows/STORY_PIPELINE.md`, `ai-workflows/CONTINUITY_AUDIT.md`, `ai-workflows/REVISE_SCENE.md`)

---

## 1. Timeline & Temporal Flow Analysis (The Disconnection)

The largest structural issue in the first draft group is the **temporal coordination** between Act I and Act II.

### The Problem
* In **Scene 5**, Heinz flees and Feli says: *"Meet me at the cutter berth. We are taking the Nur Für Den Fall."* Rolf replies that he is updating command authorizations. This implies immediate departure.
* In **Scene 6**, the three veterans are traveling along three separate, long-range trade routes (Zion Drift, New Bavaria, Tannenfall). Standard transit across these sectors to the Fünfstromknoten (The Knot) takes at least **12 to 24 hours** via commercial shuttles.
* In **Scene 8**, when the veterans arrive in the Starship Garage engineering support bays, Feli and Rolf are *still* there, with the cutter pre-heaters cycling.

If Feli and Rolf intended to leave immediately in Scene 5, why are they still in the Garage a full day later when the veterans arrive?

### The Resolution (The Alignment Edit)
We need to insert explicit structural reasons for Rolf and Feli's delay in Scene 8:
1. **Administrative Hold**: Clara Obermeier and the Governing Board have put a temporary hold on the cutter's unberthing clearance to avoid triggering a sector-wide media search while Heinz is off-grid.
2. **Sensor Calibration**: Rolf has been waiting for the station's passive sensor logs to compile and clean the sector exit displacement vectors so they can verify the exact trajectory of Heinz's cloaked jump.
3. **Feli's Media Shielding**: Feli has spent the last 18 hours in the Crown coordinating statement holds to keep *Frontier Truthline* from reporting Heinz's departure as an active flight from justice.

Making this explicit in the opening of **Scene 8** aligns the 24-hour travel time of the veterans with Rolf and Feli's departure timeline, resolving the "disconnected" temporal jump.

---

## 2. Character Voice & Competence Audit

### Heinrich "Heinz" Schmitt
* **Audit**: `Pass`
* **Voice Check**: Heinz behaves with the process-focused, structural focus of a German aerospace engineer. His trauma-induced avoidance in Scene 4 is grounded in the memory of structural failures and casualties, not self-pity. In Scene 12, his breakdown under the weight of his NCO logs is raw and cathartic. In Scene 15, his toast is appropriately dry: *"The gear failed... the load path held."*

### Rolf Petersen
* **Audit**: `Pass with notes`
* **Voice Check**: Rolf's voice is pragmatic and mechanical, utilizing structural load-bearing metaphors ("bear a load," "load path").
* **Note**: In Scene 8, Rolf should explicitly mention the administrative and sensor delays that kept them at the berth, highlighting his frustration with station bureaucracy.

### Felicia "Feli" Brandt
* **Audit**: `Pass`
* **Voice Check**: Feli acts with high professional competence. She does not play a decorative PR role. In Scene 9 and Scene 13, she uses her legal and communications knowledge to coordinate the local inquiry and force the three media feeds into a simultaneous, unedited broadcast.

### Lukas Schmitt
* **Audit**: `Pass`
* **Voice Check**: Lukas behaves with the high-anxiety, process-oriented precision of a master brewer. He is focused on temperatures, flow-rates, and export credits, displaying "worried little brother energy" without being written as incompetent.

### Oskar Teague
* **Audit**: `Pass`
* **Voice Check**: Oskar's voice reflects that of a civilian tuner and former racer who despises proprietary, locked-down military "black box" hardware that interferes with clean mechanical work.

### Major Timothy Ward
* **Audit**: `Pass`
* **Voice Check**: Major Ward behaves as a cold, procedural military liaison who transitionally honors the NCO code when confronted by the actual survivors.

---

## 3. Station Geography & Systems Blocking

* **Arrival Control (Scene 7)**: The lane scanners detect the Aegis-7 encrypted military hardware, triggering a standard divert. The veterans are moved to the Security Divert Room and then escorted via **crew-service corridors** (bypassing public areas to avoid media attention). This conforms to the clean/restricted routing rules.
* **The Starship Garage (Scene 8 & 9)**: The use of the automated laser-bonder and micro-assembly arm matches the high-tech, mechanical capabilities of the Garage.
* **The Press Suite (Scene 13)**: The media representatives are contacted via high-bandwidth video comms, keeping the major networks off-station, which matches the media system rules.
* **The Spare Tap (Scene 15)**: The bestowment takes place in the staff-only Spare Tap, past the restricted pressure doors on Hospitality Level 2, protecting the staff's privacy from public tourist eyes.

---

## 4. Candidate Canon Created by the Draft

If this draft group is promoted, the following facts must be added to the canonical owner files:
1. **Heinz's Record**: Captain, 14th Combat Engineers, IFP Defense Forces (23–25). Awarded the **IFP Star of Valor** for the Bastion Meridian ridge rescue. (File: `canon/02-heinz-schmitt.md` & `canon/12-story-chronology.md`).
2. **Heinz's Wounds**: Temporal cranial fracture (six-week coma in Munich) and compound femur fracture (requiring prototype harness servo-locks to walk). (File: `canon/02-heinz-schmitt.md`).
3. **The Veterans**: Gideon Vance (SSgt, Zion Drift cargo supervisor, lost arm/eye), Klaus Huber (Sgt, New Bavaria), Soren Lind (Cpl, Tannenfall demolitions specialist). (File: `canon/09-station-leadership.md` or a new veterans card file).
4. **Die Werkbank**: Cloaked maker space in an empty asteroid, offset key **4-9-2-0-1-7**. (File: `canon/07-colonies-and-locations.md`).
5. **The Spare Tap**: Staff-only off-shift space on Hospitality Level 2. (File: `canon/08-der-himmelskrug-station.md`).
6. **Die Vernünftige**: Predecessor weapon cooling modifications created by Heinz on the ridge. (File: `canon/05-ships.md` or weapon reference).

---

## 5. Required Action Plan to Polish the Draft

To bring the draft up to a fully polished, connected state, I propose the following targeted edits:

* **[MODIFY] [scene-08.md](file:///c:/Users/Shadow/Documents/heavenly-stein/story-dev/telemetry-of-a-savior/scene-08.md)**: Insert dialogue explaining the 18-hour delay (Clara's administrative hold and Feli's statement coordination in the Crown) to align the timeline with the veterans' transit.
* **[MODIFY] [scene-10.md](file:///c:/Users/Shadow/Documents/heavenly-stein/story-dev/telemetry-of-a-savior/scene-10.md)**: Polish the telemetry readout logs to ensure they are screen-reader friendly and use high-contrast formatting.
* **[MODIFY] [scene-12.md](file:///c:/Users/Shadow/Documents/heavenly-stein/story-dev/telemetry-of-a-savior/scene-12.md)**: Deepen the sensory details of the Werkbank's cold, dark asteroid interior to contrast with the warm copper lights of the Spare Tap in Scene 15.
