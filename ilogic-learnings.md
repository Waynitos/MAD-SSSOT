# iLogic Learnings — CLEAN SWEEPER Copy Design outside Vault

> Historical technical learnings, not a claim of an independently verified production release. Project: CLEAN SWEEPER. Updated 2026-12-01 (Australia/Brisbane). The legacy Mode 6 spec remains a separate historical implementation record; do not overwrite it with this new rule.

## Latest supplied rule (2026-12-01)

- **Rule:** `TRAVERSE_CLEAN_SUPER_CLEAN_SWEEPER_2_PHASE_COPY_DESIGN_ENHANCEMENT.iLogicVb` (uploaded, 4,215 lines; internal header `CLEAN_SWEEP_TWO_PHASE.iLogicVb` **v1.8.9**). **Status: CODE_REVIEWED** for specific patterns below; **not LOCALLY_TESTED / WORKPLACE_VALIDATED** in this session. The uploaded rule is the supplied current development candidate, not yet confirmed as the repository's deployed source or as an entirely verified baseline.
- **Technical reference supplied:** `Inventor_Vault_Copy_Design_Best_Practices.md` (engineering guidance accompanying v1.8.9). Both originals supplied in the 2026-12-01 session; do not assume either binary/source file was committed to GitHub from this documentation entry.
- **Scope:** Copy Design outside Vault's built-in Copy Design command, while handling Inventor documents in a Vault workspace. A two-phase **Copy → Relink → Rename in place → Relink/Audit** approach, for assemblies, derived parts, presentations and Inventor drawings.
- **Old system:** Legacy Mode 6 remains at [CLEAN_SWEEPER_MODE6_SPEC.md](scripts/ilogic/CLEAN_SWEEPER_MODE6_SPEC.md). Treat it as an earlier specification with different behavior, not a replacement contract for v1.8.9.

## Reported performance and reliability baseline (evidence pending)

Existing v1.8.9 learning entry reported a ~260-file Phase 2 taking ~2 hours and leaving **87 audit failures** before the latest fixes; the revised Phase 2 was **reported at ~3–6 minutes** with a clean fail-closed audit. The projected complete Copy Design + naming run was **under ~10–12 minutes**, not a demonstrated end-to-end benchmark in this review. Exact logs, test machine, source/target paths, crash traces and run IDs have not been supplied for independent validation here. **Status: INVESTIGATING** (historical user/team report, no new execution). Do not promote these measurements to VERIFIED.

## Failure history → adopted candidate safeguards

| Historical failure / risk | v1.8.9 response or lesson | Evidence status |
| --- | --- | --- |
| Access violation `0xC0000005` / Model State or duplicate-internal-ID sensitivity when using descriptor-only swaps in open `.iam` files | Prefer `ComponentOccurrence.Replace(target, True)` for assembly occurrence relinking; only pattern leader `PatternElement.Index = 1`. Use descriptor replacement for `.ipt` derived, `.ipn`, drawings and true non-occurrence references. Track changed paths with `oReplacedInAsm` to avoid duplicate operations. | CODE_REVIEWED in uploaded rule; reported failure mechanism not reproduced here |
| Slow / crashing large hidden-document batches; memory paging and retained COM wrappers | Every **8–10** opens: `DoEvents()` → `Documents.CloseAll(True)` → `GC.Collect()` / `WaitForPendingFinalizers()`. Guard closes around file moves. | CODE_REVIEWED for 10-open loop; effectiveness requires benchmark and safe-close check |
| Intermediate `Update2(True)` caused repeated subassembly constraint/geometry solves (~78-minute hang reported) | Avoid intermediate per-subassembly `Update2`; `Save2(False)` after relink, draw with `DeferUpdates`, full solve at top GA/final drawing boundary. | CODE_REVIEWED in Phase-2 assembly relink; check other update calls on whole-run path |
| Re-running a partial copy/rename produced orphans, name collisions and wrong references | Phase 1 simple prefix swap + `_2`, `_3` collisions and `CS_SourcePath`, `CS_SourceName`, `CS_CopyProject`, `CS_CopyDate` provenance properties; Phase 2 uses `*.tmp_rename` recovery, two-stage disk `File.Move`, `oClaimedTargets` plus `oMovingSources`. | CODE_REVIEWED; interrupted-run recovery untested |
| Drawing-only models and foreign/Trash references missed by simple map | Build `oSourceToCurrentMap` and `oSourceNameToCurrentMap` **before** relinking; resolve from move map + provenance + stripped filename + target / Non Std Parts lookup. Copy existing foreign/Trash project files rather than treat them as missing, subject to workspace/project search-path warnings. | CODE_REVIEWED; classification and filename-fallback ambiguity still requires tests |
| Design Accelerator Bolted Connection (`-BC`) direct opening can prompt/hang; BC suffix collisions | Skip direct `-BC` document editing; namespace counters by five-segment stem `sBCStem & "|BC"`; run `FixBCOccurrencesInFolder` via parent `oOcc.Replace` **before** final audit. | CODE_REVIEWED; sample multi-BC collision rerun needed |
| Frame Generator duplicate members and reused folders | Isolate `Frame_XX` groups; `FG-REUSE-SKIP` preserves previously copied members instead of overwriting. | CODE_REVIEWED; dependency resolution regression test needed |
| Vault add-in checkout/prompts during local copied-document saves | Preflight workspace sync warning, temporarily deactivate Vault add-in for batch, reactivate in `Finally`. | CODE_REVIEWED for lifecycle helpers; integration outcome unverified |
| Incomplete scope: presentation/drawing dependencies | Include `.ipn` dependencies and drawings (`.dwg` / `.idw`); draw list permits inclusion, Model State matching and report-only review. | CODE_REVIEWED scope; complete project test pending |

### Important contradiction / safety review

The supplied guide states **never** use descriptor replacement on open assembly occurrences, yet the supplied v1.8.9 rule still contains a fallback inside `UpdateRenamedAssembliesInPlace`: after `oOcc.Replace` throws, it tries `oOcc.ReferencedFileDescriptor.ReplaceReference(sSwapTarget)`. This may reintroduce the very crash risk being mitigated. **Status: INVESTIGATING / BLOCKED for declaring the rule crash-proof.** No code changed in this documentation update. Review the intended fallback behavior and test against a disposable collision-heavy assembly before approving a code fix.

Other caution: the guide says only one top-level GA `Update2(True)` plus final drawings, while the full uploaded file contains additional `Update2(True)` calls elsewhere. Inspect each execution path before asserting the complete rule avoids all intermediate updates. `CloseAll(True)` semantics must be checked for unsaved edits and active-document preservation under the actual Inventor version. Broad claims such as 'zero Inventor crashes', '100% relinks' or 'crash-proof' are **not VERIFIED**.

## Next bounded validation (no run authorised here)

1. Preserve original GA tree and a reproducible prior log. Run against a disposable duplicate with collision cases (`_2`, multiple `-BC`, `Frame_XX`, `.ipn`, drawing-only orphan, reused target, foreign/Trash reference, Model States).
2. Confirm origin-to-destination provenance properties and exact path maps; verify no references point to the original tree or Trash/OldVersions.
3. Explicitly test `oOcc.Replace` failure and the descriptor fallback; remove or constrain unsafe fallback only after approved change and test evidence.
4. Test interrupted `.tmp_rename` repair, reruns, Vault add-in restoration, file RO flags, and error audit ordering.
5. Capture Phase 1 and Phase 2 elapsed times, peak RAM, files processed, audit failures, version hash and logs. Only then tag **LOCALLY_TESTED / WORKPLACE_VALIDATED / VERIFIED** as appropriate.
6. If the SQLite/Apprentice out-of-process engine is pursued, treat it as a **separate PROPOSED** workstream, not a proven migration or an automatic replacement of this rule. Link its existing issue; continue PRESEARCH before development.

## Previous entry — Phase 2 Rename speed and accuracy (v1.8.9, 2026-12-01)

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
