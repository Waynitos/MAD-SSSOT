# SSA Verdict — Persistent Unresolved Inventor References

**Topic:** Ghost `?` symbols on PJ00206-3460 (E4232-10_CLEAN)

## Verdict

Do not treat `E4232-10_CLEAN` as a clean copy. More iLogic is worth it only as a fail-closed audit and a safer replace matcher, not as another attempt to resolve or delete the `?` ghosts.

AA and DA are not in conflict. The remaining `?` symbols are a missing-source problem. The moved bolts are a code problem. The current rule still has silent gaps that let both happen and still call the run done.

## More iLogic?

Yes, narrowly:

- Walk every DocumentDescriptor (including `ReferenceMissing` and descriptors with no live occurrence) before copy and after each phase.
- Fail the run while any unresolved or unexpected foreign path remains.
- Replace only by full source path, and only when that target uniquely matches.
- If an occurrence transform jumps, revert and do not save.

Not worth doing:

- More `oOcc.Replace` by number or bare name
- Occurrence-delete of ghosts (finds 0 when there is no live occurrence)
- `ReplaceReference` against a file that is not on disk

## Safest recovery now

1. Do not run Phase 3/4 again, do not occurrence-delete the `?`, and do not `ReplaceReference` the ghost.
2. For each `?`, Get the file from Vault if it exists. If it does not, the manual delete already done is the right repair for that symbol.
3. Audit every unresolved DocumentDescriptor on the new GA, not only live occurrences. List every remaining path outside the new project. Compare every Bolted Connection occurrence transform to the source GA.
4. Classify the remaining links. Only a true Design Accelerator/library descriptor or a Vault lock is “leave it, check it out, or regenerate it”. A missing file, a foreign file that exists but was not copied, or a leftover `_ReferenceCopy` is a closure or matching gap.
5. Restore or regenerate any BC whose position jumped. If several moved, or the remaining links cannot be classified, abandon this copy and redo it after the gate below.

## Process change

Do not start Phase 2 until the referenced-file set is closed. Every DocumentDescriptor is listed, including unresolved and non-occurrence ones. Missing files and unexpected foreign paths (BR190E10, Brian Test, `_ReferenceCopy`, out-of-tree GTA/GT) are quarantined and either resolved from Vault or explicitly skipped by the user. After copy and after each replace pass, zero unresolved descriptors and zero unexpected occurrence moves are required before anyone calls the tree clean. Never bind a Bolted Connection by bare filename or number.

## Bottom line

The ordinary SaveAs path still works. `ReplaceReference` cannot invent a missing file. Deleting a ghost is reasonable damage control; it does not prove the rest of the copy is good. If the audit shows more than a handful of wrong BC binds, abandon this copy, Get the full source closure from Vault, and redo Copy Design on a gated rule.
