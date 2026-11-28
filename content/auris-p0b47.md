# Diagnosing Toyota Auris Hybrid P0B47-123: Healthy Cells, Corroded BSU Pin

*A mechanic condemned the high-voltage battery pack on my 2013 Toyota Auris Hybrid after fault code `P0B47-123`. A dead scrapyard replacement pack forced a load-test and waveform investigation that traced the fault to one corroded pin on Battery Smart Unit board `175131-7230`.*

My 2013 Toyota Auris Hybrid (`ZWE186`) lit up with "Check Hybrid System" and logged fault code `P0B47-123` (Hybrid Battery Voltage Sensor "C" Circuit Low). A mechanic read the code, told me the battery cells were dead, and recommended replacing the entire high-voltage battery pack. We installed a used replacement pack from a scrapyard, which arrived completely dead (`P308A`, `0 V` across all blocks). That failed swap forced me to diagnose my existing pack instead of throwing it away. Testing the pack under real electrical load cleared the cells, and opening the battery's monitoring board exposed a single metal pin corroded all the way through.

![2013 Toyota Auris Hybrid exterior](assets/00-auris-hybrid-exterior.jpg)
*The 2013 Toyota Auris Hybrid (`ZWE186`) that threw `P0B47-123`.*

### How a Toyota Hybrid Battery Pack Works (30-Second Primer)

Before diving into the measurements, it helps to know what sits under the rear seat of a Toyota hybrid. The high-voltage battery pack is not one giant cell — it is a stack of **28 rechargeable nickel-metal hydride (`Ni-MH`) modules** bolted together in series with flat copper strips (**busbars**) to produce roughly `200–240 V DC`.

The car's computer does not monitor each module individually. Instead, thin voltage-sense wires group the 28 modules into **14 pairs ("blocks", labeled `v01` through `v14`)**, each measuring roughly `15–17 V`. Those 14 sense wires run into an orange connector on a small circuit board bolted to the end of the pack: the **Battery Smart Unit (BSU)**. The BSU measures every block voltage and reports it to the car's main **hybrid ECU** (the computer that coordinates the gasoline engine and electric motors).

![Candid view of the opened 28-module Ni-MH hybrid battery pack showing all cells, copper busbars, and orange sense harness](assets/16-opened-pack-cells-candid.jpg)
*Inside the pack: 28 Ni-MH modules bolted together with copper busbars, with the orange voltage-sense harness running along the front and the second battery pack in the background.*

### System & Case Summary

| Parameter | Specification / Finding |
|---|---|
| Vehicle | 2013 Toyota Auris Hybrid (`E180` / `ZWE186`) |
| Primary DTC (Fault Code) | `P0B47-123` — Hybrid Battery Voltage Sensor "C" Circuit Low (Pending, Current, History) |
| Replacement Pack DTC | `P308A` — `0 V` reported across all 14 blocks |
| Existing Pack (`S`) | Toyota `G9510-12020` (OEM replacement cover; barcode suggests 2018) |
| Scrapyard Pack (`S1`) | Toyota `G9280-12020` (factory cover; barcode suggests 2013) |
| BSU PCB Marking | `175131-7230` with orange `>PA66-GF15<` voltage-sense header |
| Diagnostic Tools | Autel OBD-II scanner (live data, freeze frame, Graph Merge), digital multimeter |
| Rework Tools | Soldering iron, insulated hookup wire |

---

## 1. The Failed Pack Swap & Barcode Audit

When we bolted in the used scrapyard pack (`S1`, part `G9280-12020`), the car immediately threw `P308A`: `0 V` across every block. Before hunting for a second replacement, I compared the white Primearth EV Energy barcode labels printed on both housings.

In Toyota's serial numbering format, the five digits immediately following the `12020` model code appear to encode the manufacture date as `YYMDD` (two-digit year, single-digit/hex month, two-digit day). By my reading, the pack already in my car (`S`, part `G9510-12020`) was built in March 2018, while the scrapyard pack (`S1`) was built in July 2013. I have not verified that date decoding with Toyota, so treat it as my interpretation. Even without Toyota's confirmation, the covers told a clear story: `S` carried Toyota's universal multilingual OEM replacement warning labels, whereas `S1` carried the older factory-line cover and was dead on arrival.

![Side-by-side comparison of Pack S (2018 OEM replacement) and Pack S1 (2013 scrapyard pack)](assets/15-pack-s-vs-s1-housings.jpg)
*Left: existing pack `S` (`G9510-12020`, universal OEM replacement cover). Right: scrapyard pack `S1` (`G9280-12020`, factory-line cover) that threw `P308A`. Serial barcode strips blurred.*

I put pack `S` back into the car. To my surprise, the car entered `READY` mode and drove — already a strong hint that the battery cells were not dead. Still, clearing the fault code with an **OBD-II scanner** (a diagnostic tool plugged into the port under the steering wheel) did not stick: `P0B47-123` returned immediately as Pending, Current, and History.

Because the hybrid ECU distrusted the voltage reading from Sensor "C" (the sense channel for blocks 2 and 3), it stayed in **protective mode**:
- Locked the battery cooling fan at `35.5%–37%` duty (`91.5–99.5 Hz`) even though pack temperatures sat at a normal `26.4–29.7 °C` (intake `26.0–27.9 °C`).
- Kept the gasoline engine running continuously.
- Capped net battery current near zero (`0 A` at idle, `0.98 A` with air conditioning at maximum).

One subtle trap showed up here: disconnecting the car's regular 12V battery during the swap reset the ECU's learned **internal resistance** table (`r01`–`r14`) to its factory default of `0.019 Ω`. Internal resistance measures how much a battery resists current flow — as cells wear out, resistance climbs and voltage sags under load. Because the ECU computes resistance dynamically from voltage drop divided by current (`ΔV / ΔI`), and protective mode kept current near zero, those scanner readings stayed frozen at `0.019 Ω` and told me nothing about cell health.

---

## 2. Baseline OBD-II Scans & Bench Voltages

To check whether the 14 blocks were balanced, I logged all 14 voltages (`v01`–`v14`) across three states: idle (`0 A`), charging with AC at maximum (`1150 W`, `0.98 A` net battery current), and direct multimeter measurements on the workbench after removing the pack.

| Block / Pair | Scan 1: Idle (`0 A`) | Scan 2: AC Max (`0.98 A`) | Bench Multimeter (Service Plug Out) |
|---|---|---|---|
| `v01` / Pair 1 | `16.05 V` | `16.78 V` | `16.11 V` |
| `v02` / Pair 2 | `15.58 V` (`min 15.19 V`) | `16.68 V` | `16.09 V` |
| `v03` / Pair 3 | `15.93 V` | `17.03 V` | `15.90 V` |
| `v04` / Pair 4 | `16.19 V` | `17.07 V` | `15.86 V` |
| `v05` / Pair 5* | `15.95 V` | `17.12 V` | `4.50 V`* (open circuit) |
| `v06` / Pair 6 | `15.97 V` | `17.12 V` | `15.70 V` |
| `v07` / Pair 7 | `15.88 V` | `17.12 V` | `15.90 V` |
| `v08` / Pair 8 | `15.78 V` | `17.17 V` | `16.00 V` |
| `v09` / Pair 9 | `15.90 V` | `17.10 V` | `15.90 V` |
| `v10` / Pair 10 | `15.78 V` | `17.12 V` | `16.08 V` |
| `v11` / Pair 11 | `15.90 V` | `17.12 V` | `16.10 V` |
| `v12` / Pair 12 | `15.97 V` | `17.12 V` | `16.10 V` |
| `v13` / Pair 13 | `16.10 V` | `16.93 V` | `16.10 V` |
| `v14` / Pair 14 | `16.07 V` | `16.76 V` | `16.00 V` |
| **Total Pack / 12V Aux** | **`222 V` / `12.14 V`** | **`239 V` / `14.46 V`** | — |

*\*Why Pair 5 read `4.50 V` (`4.8 V` on re-check): Before opening any Toyota hybrid pack, you pull the **orange Service Plug** — a removable safety disconnect wired in series between Modules 10 and 11 (right inside the 5th pair). Removing it splits the `~200 V` pack into two isolated `~100 V` halves. Measuring across Pair 5 with the plug out simply probes an open circuit, showing a harmless floating voltage rather than a dead block. Probing physically from one end of the stack can also reverse pair numbering relative to the ECU's logical `v01`–`v14` order.*

![14-block voltage profile across charging, idle, and bench multimeter states](assets/02-fig1-voltage-uniformity.png)
*FIG 1: Block voltages across charging (`239 V`), idle (`222 V`), and bench multimeter checks. Center blocks `v03`–`v12` tracked within `0.14 V` (`17.03–17.17 V`) under charging; only `v02` dipped lower on OBD-II, fitting a local issue near the Sensor "C" (`v02`/`v03`) tap.*

![Bench inspection setup with multimeter displaying 004.8 V across the open Service Plug split](assets/13-bench-multimeter-4v8.jpg)
*Bench multimeter displaying the `004.8 V` floating open-circuit reading across Pair 5 with the orange Service Plug removed.*

---

## 3. High-Current Reverse Load Test (`33.72 A`)

Resting voltages cannot prove that cells or wiring are healthy. A pinched garden hose still holds full static water pressure until you open the nozzle. I needed real discharge current to see whether any block collapsed under load.

Two practical constraints got in the way:
1. Protective mode kept idle battery current below `1 A`.
2. My Autel scanner only records the 7 live parameters (`PIDs`) visible on the current screen.

To work around both, I pinned `v01`, `v02`, `v03`, pack current (`Power resource IB`), and the pack min/max block summaries onto one screen. Toyota hybrids have no mechanical reverse gear — **Reverse is driven purely by the electric motor (`MG2`)** drawing power from the high-voltage pack. Holding the brake pedal firmly and shifting into Reverse for 3–5 seconds forced real discharge current even with the gasoline engine running.

The test drew `33.72 A` at peak across three consecutive logged frames:

| Logged Parameter | Frame 23 (`18.08 A`) | Frame 24 (`33.72 A`) | Frame 25 (`32.26 A`) |
|---|---|---|---|
| `v01` | `16.29 V` | `15.90 V` | `15.83 V` |
| `v02` | `15.97 V` | `15.66 V` | `15.63 V` |
| `v03` | `16.19 V` | `16.05 V` | `15.80 V` |
| Pack Min / Max | `15.90 / 16.41 V` | `15.97 / 16.44 V` | `16.02 / 16.28 V` |
| **Min–Max Spread** | **`0.51 V`** | **`0.47 V`** | **`0.26 V`** |

![Autel scanner Frame 24/70 showing 33.72 A peak Reverse load](assets/09-autel-load-test-33a.jpg)
*Autel Frame 24/70 at `33.72 A` peak Reverse load: `v01` (`15.90 V`), `v02` (`15.66 V`), and `v03` (`16.05 V`) hold tightly together (`0.47 V` pack spread) with no weak-cell collapse.*

**Why I am not quoting an internal resistance (`dV / dI`) number:** I tried calculating per-block internal resistance from these three frames, but the answer swung from `~9` to `~32 mΩ` depending on which two frames I paired (for example, `v03` yields `9 mΩ` between Frames 23–24 and `27.5 mΩ` across Frames 23–25 because OBD-II polls voltage and current sequentially rather than simultaneously). Rather than quote a noisy estimate, I trust the verified voltage spread: `<= 0.51 V` up to `33.72 A` with zero block collapse. Three short frames do not prove the pack is brand new, but nothing in them pointed at dead cells.

---

## 4. Freeze Frames & The `0.5 s` Sawtooth Breakthrough

Checking two **Freeze Frame** snapshots (the ECU's saved sensor readings at the exact moment `P0B47-123` latched) looked deceptively normal: `17.2–17.7 V` across all blocks under `-19.22 A` charging (with Detail Code `123` confirming Sensor "C"), and `15.01–15.84 V` under lighter load. Static voltage-sense lines carry almost no current, so a corroded contact still passes resting voltage, and Toyota's BSU can substitute estimated values into Freeze Frame data when a sensing channel fails.

To catch what was actually happening in real time, I plotted `v01`, `v02`, and `v03` together using Autel's **Graph Merge** while holding the car in Reverse.

![Autel Graph Merge capture showing repeated downward dips on v02](assets/03-autel-graph-merge-sawtooth.png)
*Actual Autel Graph Merge capture for `v01`, `v02`, and `v03`. While `v01` (`15.53 V`) and `v03` (`15.05 V`) stay smooth, the green `v02` trace drops repeatedly. Numbers on the right are cursor readouts, not a summary.*

While `v01` and `v03` stayed smooth, `v02` dropped sharply by `~1.5 V` (down to `14.02 V`) roughly every half-second, then snapped right back. (The repeated dips are clear in the capture above, though exact timing cannot be read off the static photo alone.)

Battery chemistry does not drop `1.5 V` and recover instantaneously on a fixed half-second clock. **Working hypothesis:** the BSU periodically injects a tiny diagnostic test current onto the sense lines to check for broken wires. On a healthy pin (near-zero resistance), that pulse causes no visible voltage drop. On a corroded, high-resistance contact along the shared Block 2/3 sense path, **Ohm's Law (`ΔV = I × R`)** turns that tiny pulse into a sharp `~1.5 V` downward spike. I could not confirm the BSU's internal test-pulse circuit in Toyota documentation, so treat this as a working theory — but it ruled out the cells and pointed straight at the Sensor "C" wiring and connector.

![Illustrative schematic of the hypothesized V = I x R sawtooth mechanism](assets/04-fig3-sawtooth-hypothesis.png)
*FIG 3 (illustrative schematic): Hypothesized `ΔV = I × R` mechanism showing how a periodic diagnostic pulse creates rhythmic dips on a high-resistance sense pin. Compare with the real scanner capture above.*

---

## 5. Teardown: Busbar Red Herring & BSU Board `175131-7230`

> **High-Voltage Safety Notice:** Toyota Ni-MH hybrid packs operate at `~200–240 V DC`. This article is a diagnostic record, not a DIY repair guide. Working inside a hybrid battery pack requires high-voltage training, Class 0 insulated gloves, and Toyota's service documentation.

![Rear-seat battery bay with Pack S installed and orange high-voltage cable visible](assets/14-rear-seat-battery-bay.jpg)
*Pack `S` in the rear-seat battery bay, showing the orange high-voltage cable and service plug before removal to the workbench.*

![Opened 28-module hybrid battery pack on the bench](assets/05-opened-pack-bench.png)
*Pack `S` on the bench with the top metal cover unbolted, exposing the 28 Ni-MH modules, busbar rail, and BSU bay.*

Unclipping the orange plastic busbar cover revealed green corrosion on the upper 3–4 copper busbars and nuts. Over years of use, small traces of **alkaline electrolyte** (the conductive fluid inside Ni-MH cells) can seep around terminal seals and oxidize copper green. I removed and cleaned the corroded busbars and nuts, cleaned the outside of the orange sense plug, reassembled and reinstalled the pack, and cleared codes. `P0B47-123` came straight back.

![Green corrosion on the upper 3-4 copper busbars and nuts](assets/10-busbar-green-corrosion.jpg)
*Green corrosion concentrated on the upper 3–4 copper busbars and nuts. Cleaning these did not clear `P0B47-123`.*

Looking closely at the unplugged orange voltage-sense harness and its mating socket on the BSU gave the first physical clue: white and blue-green residue sat right inside the bottom pin cavities.

![Close-up of the orange voltage-sense plug held in gloved hands showing corrosion in the bottom sockets](assets/17-orange-sense-plug-corrosion.jpg)
*The orange voltage-sense plug removed from the BSU: white and blue-green residue sits around the bottom pin cavities.*

![Close-up looking into the orange BSU connector header socket showing corroded bottom pins](assets/18-bsu-orange-header-socket-corrosion.jpg)
*Looking straight into the orange BSU header socket while still in the pack housing: corrosion and residue sit at the bottom pins.*

I reopened the pack, removed the Battery Smart Unit, and unclipped PCB `175131-7230` from its metal and plastic housing.

![Removed BSU PCB 175131-7230 showing board marking and orange header](assets/12-bsu-pcb-175131-7230.jpg)
*BSU PCB `175131-7230` removed from its enclosure, showing the orange `>PA66-GF15<` header and channel input resistors.*

![Side view of the orange header and resistors R835 to R846](assets/07-bsu-header-side-r835-r846.png)
*Side view of the orange header pins and surface-mount input resistors `R835`–`R846`.*

Behind the orange header, the smoking gun was unmistakable:
1. One metal header pin right next to surface-mount resistors `R843` and `R845` was corroded completely through, with only a blackened, high-resistance crust bridging the break.
2. The neighboring pin already showed early blue-green oxidation at its upper bend.

![Macro view of the corroded header pin on BSU board 175131-7230 next to resistor R845](assets/06-bsu-pin-corrosion-macro.png)
*Smoking gun: macro view of the completely corroded-through header pin near `R845`, with early blue-green oxidation starting on the neighboring pin bend.*

My best guess is that alkaline electrolyte from the corroded upper busbars crept along the thin copper strands of the voltage-sense wire (capillary wicking) and made it past the connector seal onto the BSU header pins. I did not cut open the harness to prove that path.

![Diagram of pack topology and suspected electrolyte migration path](assets/08-fig2-pack-layout-hypothesis.png)
*FIG 2: Pack topology and suspected electrolyte migration path (working hypothesis, not a direct measurement).*

---

## 6. PCB Bypass Rework & Verification

To restore a clean, low-resistance electrical connection without replacing the entire BSU, I soldered an insulated black jumper wire directly to the PCB solder pad on the underside of board `175131-7230` and routed it around the orange connector housing to bypass the severed pin.

![Underside of BSU PCB 175131-7230 showing the jumper wire soldered to the pad](assets/11-bsu-underside-jumper-solder.jpg)
*Rework (bottom): insulated black jumper wire soldered directly to the underside PCB pad.*

![Top of repaired BSU PCB 175131-7230 with jumper wire routed around orange header](assets/01-bsu-board-repaired-jumper.png)
*Rework (top): insulated jumper wire routed cleanly around the orange header prior to re-casing.*

After reassembling the BSU, reinstalling the 2018 pack, and clearing codes:
- `P0B47-123` cleared immediately and did not return.
- The "Check Hybrid System" warning turned off.
- The battery cooling fan dropped back to normal operation.
- The live Autel voltage graph smoothed out with no further `v02` dips.

---

## Diagnostic Progression Summary

| Phase | Hypothesis Tested | Evidence Recorded | Conclusion |
|---|---|---|---|
| 1. Pack swap & barcode audit | Original pack is worn out; scrapyard pack `S1` is a viable replacement. | `S1` threw `P308A` (`0 V`); barcode labels suggested `S` = 2018 vs. `S1` = 2013 (unverified with Toyota). | Rejected `S1`; retained newer pack `S`. |
| 2. Baseline & AC Max scans | Block 2 (`v02`) is weak. | DTC is `P0B47-123` (Sensor "C" circuit), not `P0A80`; `v03`–`v12` within `0.14 V` (`17.03–17.17 V`). | Protective mode capped current (`< 1 A`); load test needed. |
| 3. Reverse load test (`33.72 A`) | High discharge current will expose weak Ni-MH cells. | Min–max spread `<= 0.51 V` across `18.08–33.72 A`; `v02` held `15.66 V` at peak. | Cells cleared — inspect sensing circuit, not modules. |
| 4. Busbar cleaning & Graph Merge | Surface busbar corrosion caused `P0B47-123`. | `P0B47-123` returned after cleaning; Graph Merge showed `~1.5 V` dips on `v02` every `~0.5 s`. | High contact resistance deeper in Sensor "C" path. |
| 5. BSU teardown & bypass | Corrosion reached the BSU orange header. | Header pin near `R843`/`R845` on `175131-7230` corroded through; jumper bypass cleared `P0B47-123`. | Root cause confirmed and resolved. |

---

## Scope, Caveats & Open Questions

Clearing `P0B47-123` proves the corroded header pin caused the fault, and the `33.72 A` load test shows the cells were not collapsing. It does not prove long-term durability: a soldered bypass wire is a one-off field repair, not a Toyota-approved fix.

Three practical follow-ups apply if this BSU or pack is ever opened again:
1. **Jumper strain relief:** Secure the jumper wire where it loops around the PCB edge (Kapton tape or neutral-cure silicone) so road vibration cannot rub through its insulation.
2. **Neighboring pin watch:** Because early blue-green oxidation already sits on the adjacent pin, any future voltage-sensor code (`P0B3D`–`P0B83`) points straight back to this header.
3. **Fresh ECU resistance baseline:** Once out of protective mode, scanning `r01`–`r14` after a normal drive with acceleration and regenerative braking records the ECU's newly learned internal resistance baseline.

Two open technical questions remain: has anyone else seen this exact pin near `R843`/`R845` fail on `175131-7230` (`ZWE186` / Gen 3 Toyota Ni-MH packs), and has anyone reverse-engineered the BSU front-end around `R835`–`R846` to confirm whether it injects a periodic open-wire test pulse?
