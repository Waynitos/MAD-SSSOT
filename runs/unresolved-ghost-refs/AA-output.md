# AA Position — Persistent Unresolved Inventor References

**Topic:** Ghost `?` symbols that survive sweeps (DocumentDescriptor-only, missing files, `_ReferenceCopy`)

## Strongest case FOR an iLogic / process fix

A sweep that still has unresolved links is not finished. The remaining set on PJ00206-3460 (old BR190E10 / Brian Test paths, `_ReferenceCopy`, GTA/GT assemblies, missing SANS1123-350 BLIND.ipt) shows the copy never captured a closed reference graph. A later replace pass cannot invent a file that was never copied.

The ghost SANS blind existed only as a DocumentDescriptor, not a live ComponentOccurrence. Any closure built only from live occurrences or resolved FileDescriptors will miss it and still call the copy good. Number-only `oOcc.Replace` on Bolted Connections then made it worse by matching the wrong instance and moving bolts.

**What must change:**

1. Walk every FileDescriptor and DocumentDescriptor (including unresolved and non-occurrence) before copying. Quarantine missing or foreign paths.
2. Do not treat “files copied” as success. After copy and after each replace pass, audit unresolved links and fail the run while any remain.
3. Never replace a Bolted Connection by number or bare filename. Match by full source path only. If the occurrence transform jumps, revert and fail that item.
4. Treat DocumentDescriptor-only ghosts as first-class: resolve to a real file or block with an explicit skip/fail log.
5. Gate any “clean” declaration on zero unresolved references and zero unexpected occurrence moves.

**Conclusion:** More iLogic is justified as a fail-closed audit and safer matcher, not as another attempt to force-resolve missing files.
