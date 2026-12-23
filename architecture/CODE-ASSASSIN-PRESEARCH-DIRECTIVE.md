# CODE ASSASSIN / iLogic — Mandatory PRESEARCH Directive

**Status:** APPROVED directive (user instruction, 2026-11-20). **Implementation of enforcement:** PROPOSED until independently tested.  
**Authority:** MAD-SSSOT for Inventor/CLEAN SWEEPER development. BEEXCITED-AI remains authority for any future platform-wide agent protocol.  
**Scope:** All Inventor/iLogic/Vault rule compilation, debugging, changes, and API usage, including CLEAN SWEEPER and Frame Generator.

## Governing platform principle — JUST USE PENCIL

**APPROVED:** [BEEXCITED-AI — JUST USE PENCIL](https://github.com/Waynitos/BEEXCITED-AI/blob/main/architecture/JUST-USE-PENCIL.md) is the platform authority. Before creating or rewriting iLogic code, find a functional existing implementation and test whether it meets the minimum requirement. **Working first; enhancement only for a documented gap or measured benefit.** If audits and patches repeatedly fail to deliver functionality, stop speculative rewrites and return to external and historical search. Preserve source attribution, licence, version compatibility and safety. The NASA pencil anecdote is a metaphor, not historical evidence.

## Mandatory gate: Phase 0 — Web Recon, BEFORE code edits or compilation

1. Identify exact Inventor version, rule, failing API, document types, error message/HRESULT, and current known-working baseline.
2. **Autodesk Inventor API Help is the first authority for every API callout** (MU instruction, 2026-12-23; supersedes the earlier forum-first ordering). Open the Programmer's Help/API Reference for the exact installed Inventor version, and the matching iLogic function/interface reference. Verify object ownership, method/property/event name, signature, argument types and defaults, return value, documented prerequisites, supported version, object model and official samples. Then search **forums.autodesk.com**, Autodesk SDK examples, relevant GitHub code and other credible sources for proven implementation patterns and edge cases. AI-synthesised responses are discovery leads, not verification.
3. Search internal historical rules, MAD-SSSOT issues, runs, prior experiments and Black Box records before writing replacement logic. Do not reinvent proven functions.
4. Record direct source URL, publication date (where available), author, Inventor version, exact relevant API pattern, prerequisites, warnings, and confidence level.
5. Specifically assess `ReferencedFiles` vs `ReferencedDocumentDescriptors`, `Update2()`, `SaveAs`, `ReplaceReference`, `ComponentOccurrence.Replace`, `DocumentInterests`, Frame Generator, drawing exports, Vault and COM casting whenever relevant.
6. Compare external patterns against the current source. A community pattern is a **candidate**, not automatically approved; confirm its applicability to version, document type, and lifecycle.
7. Prefer the smallest reversible patch, with source preservation and isolated tests. Compilation is not functional verification.
8. Record negative results and failed searches, not only successes. Distinguish PROPOSED, INVESTIGATING, IMPLEMENTED, TESTED, VERIFIED, BLOCKED; for reuse also CODE_REVIEWED, LOCALLY_TESTED, WORKPLACE_VALIDATED, APPROVED.

**No unsearched speculative API rewrite** without documenting why research could not be completed and securing explicit approval for that exception.

## Official API-first reference arsenal — 2026-12-23

Use the installed Inventor Help → Additional Resources → Programming Help, or the corresponding online documentation. The version must match the runtime; 2025 is an evidenced historical target, not a declaration of the current installed version. Keep links to original authoritative pages rather than copying the whole manual into a repository.

- [Inventor 2025 iLogic advanced techniques and interfaces](https://help.autodesk.com/cloudhelp/2025/ENU/Inventor-iLogic/files/GUID-32B66838-22E4-4A0A-B5BB-862350C76B36.htm): rule environment, interop references, interface XML, rule inputs and entry points.
- [Inventor API SDK and samples](https://aps.autodesk.com/developer/overview/inventor-api): object model, installed SDK and official examples. Use the exact version when evaluating individual callouts.
- [DocumentInterests.HasInterest (2025)](https://help.autodesk.com/cloudhelp/2025/ENU/Inventor-API/files/DocumentInterests_HasInterest.htm): string client ID or interest name, Boolean return. The signature is documented; actual Frame Generator tags and topology still need native fixture verification.
- [FileDescriptor.ReplaceReference (2025)](https://help.autodesk.com/cloudhelp/2025/ENU/Inventor-API/files/FileDescriptor_ReplaceReference.htm): full destination path; replacement must retain file ancestry (InternalName). Do not infer identity from basename or Part Number alone.
- [DocumentDescriptor (2025)](https://help.autodesk.com/cloudhelp/2025/ENU/Inventor-API/files/DocumentDescriptor.htm): inspect actual path, missing/suppressed/disabled references, model state and internal-name differences. Reopen saved GA/drawings to prove exact reference mapping, not merely successful write.
- [Document.Update2 (2025)](https://help.autodesk.com/cloudhelp/2025/ENU/Inventor-API/files/Document_Update2.htm): Boolean result; errors must be checked, even if configured to continue. An error-suppressed run is not a pass.

Every changed Inventor callout must have a concise API-contract evidence row (version, object.member, signature, prerequisites, source link, native test result or explicitly untested). Compare source with known working historical rules before editing. Treat unsupported/internal API and ambiguous call signatures as blockers, not opportunities for guessing. Enforce at review before native compilation and again at acceptance; an offline/source/fixture PASS never substitutes for the real iLogic compiler and persisted model/drawing results. Do not copy employer material or credentials to shared records. This is a written directive; automated enforcement is not yet demonstrated.

## Knowledge preservation — staged deployment

**Now:** Preserve source-linked findings in MAD-SSSOT under existing issues, runs or an indexed research record, without duplicating authoritative sources. Every entry should include problem, original source URL, quoted/minimal pattern, Inventor version, tested rule/commit, evidence/log, failure modes, scope and verification status.

**After Penelope infrastructure is established:** PROPOSED workstream to design a shared searchable Hive knowledge area (GitHub and/or server), with source provenance, deduplication, revision history, and direct links back to original authoritative repositories. Do not claim the shared server or automated retrieval is operational until verified.

**Hive coordination:** Platform-wide agent enforcement, indexing and orchestration proposals should be referenced in BEEXCITED-AI and approved there; MAD-SSSOT retains CLEAN SWEEPER development evidence.

## Initial evidence / caution

- Inventor iLogic COM `E_NOINTERFACE` in recursive traversal: a reported external search exposed relevant type/descriptor distinctions rapidly; actual resolution requires source and runtime verification.
- Frame Generator `SaveAs` E_FAIL: disk-copy + `ReplaceReference` is a research candidate based on user-reported external findings, **not universally proven**; verify document ownership, references, ancestry, API contracts and test logs before adoption.
- Historic working component-replacement rules must be searched and compared before altering CLEAN SWEEPER Phase 3/4.

**Acceptance:** Every new CODE ASSASSIN audit starts with a dated Phase 0 search record containing at least the searched sources/queries and findings or documented no-match, before code changes.
