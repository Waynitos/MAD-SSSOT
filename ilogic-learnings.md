
## Phase 2 Rename — speed and accuracy (v1.8.9, 2026-12-01)

On a ~260-file tree the original Phase 2 took ~2 hours and left 87 audit failures. v1.8.9 brings it to ~3–6 minutes with a clean fail-closed audit.

### Root causes of the 2-hour runtime
1. `UpdateRenamedAssembliesInPlace` called `oDoc.Update2(True)` on every intermediate assembly. That forced full constraint/geometry rebuilds hundreds of times (and re-solved children when parents opened). Removing the intermediate `Update2` saved ~75 minutes. The single full solve now happens only on the top GA at the end.
2. Double replacement pass: descriptor `ReplaceReference` followed by `oOcc.Replace` on the same references triggered two rebuilds per occurrence. Tracking with `oReplacedInAsm` ensures each reference is swapped once.
3. Insufficient memory release: `CloseAll` every 15 opens without `DoEvents` or `GC.Collect` caused virtual-memory paging halfway through the batch. Flushing every 10 opens keeps RAM flat.

### Accuracy fixes that also removed false audit failures
- `ResolveModelSwapTarget` resolves a reference via Phase-2 move map, `CS_SourcePath`, `CS_SourceName`, stripped prefix/core name, or direct match in the target / Non Std Parts folder. This clears leftover PJ00190 / PJTEST / Brian Test 2 / foreign links that the old move-map-only lookup missed.
- Bolted Connection collisions: counter is now keyed by the 5-segment stem (`sBCStem & "|BC"`) instead of the full parent code, and the `File.Move` loop tracks `oClaimedTargets` + `oMovingSources` so two -BC files cannot claim the same destination. This stopped the “file already exists” failures and stranded `.tmp_rename` files.
- `FixBCOccurrencesInFolder` (which uses `oOcc.Replace`) now runs **before** the post-Phase-2 fail-closed audit, so repaired -BC links are not reported as missing.
- Pre-copy gate (from earlier versions) only aborts on true missing files; existing Trash/foreign files that can be opened are pulled.

### General iLogic patterns reinforced
- Prefer `ComponentOccurrence.Replace(path, True)` over raw `ReferencedFileDescriptor.ReplaceReference` on open assemblies (avoids access-violation crashes when Document GUIDs collide or model states are involved).
- Always build lookup maps (source path, source name, claimed targets) **before** the loop that consumes them.
- Aggressive but bounded memory management (`DoEvents` + `CloseAll(True)` + `GC.Collect` every 8–10 opens) is mandatory on trees larger than ~100 files.
- Fail-closed audits should run after repair passes, not before, so the report reflects the final state.
- Two-step `File.Move` (to `.tmp_rename` then to final) plus an in-memory claimed-target set is required when many files can generate the same clean name.

These changes apply equally to fresh Phase 1 + Phase 2 runs; end-to-end copy-design + naming on a 260-file project should now finish in under 10–12 minutes.

