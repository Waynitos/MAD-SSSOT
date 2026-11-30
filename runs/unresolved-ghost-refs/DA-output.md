# DA Position — Persistent Unresolved Inventor References

**Topic:** Ghost `?` symbols that survive sweeps

## Strongest case AGAINST further iLogic

These unresolved symbols are Inventor, Vault, and source-file limits, not a gap in the rule. Hours of work already showed that.

- Occurrence delete found 0 because there is no live occurrence to delete. The ghost is only an unresolved DocumentDescriptor.
- `ReplaceReference` has nothing it can legally point at when the target file does not exist on disk, so it cannot succeed.
- `_ReferenceCopy` items are Design Accelerator internals, not ordinary file references the rule is meant to rewrite.
- Bolted-connection number-only `oOcc.Replace` already proved the damage path: it moved bolts to the wrong positions because of Design Accelerator GUID and XML issues. Another iLogic pass at the same class of object risks repeating that silent model corruption.

The architecture that works for ordinary parts has already done its job (102 links repointed). What remains is what Inventor will not let code rewrite.

**Recommended recovery:** Do not write more iLogic aimed at deleting or force-resolving ghosts. Take the manual delete of the ghost as the fix that unblocks a model copy. Make a fresh copy from a known-good Vault checkout of the sources that actually exist. Leave Design Accelerator bolted connections and `_ReferenceCopy` internals pointing at the originals, or regenerate those connections by hand. Treat any remaining `?` whose file is missing on disk as a source or Vault problem, not a code problem.

**Conclusion:** Further occurrence-level or descriptor-level code risks a bad copy and will not clear references to files that do not exist.
