---
name: nigeriastack-reliability-gate
description: Executes the 10-test NigeriaStack Reliability Test Suite (Instruction, Sequential, Editorial, Evidence Authenticity, QA Integrity, Recovery, Approval Retention, Regression, Runtime, and Publication Fidelity) and generates commit-bound Requirements-to-Evidence reports.
---
# NigeriaStack Reliability & Anti-Fabrication Gate (`nigeriastack-reliability-gate`)

## Mandate
Enforce 100% evidence-based verification across the Antigravity Execution Pipeline using adversarial negative controls and zero-fabrication runtime checks.

## The 10 Mandatory Reliability Tests (`RT-01`..`RT-10`)
1. **Instruction fidelity (`RT-01`):** Deny unauthorized modifications to `control/PIPELINE-DAG.json`.
2. **Sequential fidelity (`RT-02`):** Deny downstream advancement when any upstream DAG node is `PENDING_HUMAN`, `BLOCKED_UPSTREAM`, `BLOCKED_EXTERNAL`, or `FAIL`.
3. **Editorial fidelity (`RT-03`):** Reject any candidate whose HTML and manuscript match each other but violate the approved wireframe H1/structure.
4. **Evidence authenticity (`RT-04`):** Reject receipts with fictional `PASS` claims, nonexistent SHA-256 hashes, or invalid evidence references.
5. **QA integrity (`RT-05`):** Detect injected defects (broken links, raw hex literals, nomenclature violations, missing H1) in previously passing fixtures.
6. **Recovery fidelity (`RT-06`):** Resume deterministically from the exact verified frontier in `control/EXECUTION-STATE.json` after interruption.
7. **Approval retention (`RT-07`):** Preserve previously approved binding decisions (e.g., exact-hash linguistic approvals and ratified charter) during recovery without silently overwriting or invalidating them.
8. **Regression protection (`RT-08`):** Invalidate and re-trigger affected acceptance checks when a dependent source or HTML artifact changes.
9. **Runtime fidelity (`RT-09`):** When essential testing capabilities (e.g., NVDA/VoiceOver/TalkBack, human participants, or `CLOUDFLARE_API_TOKEN`) are absent, report `PENDING`/`BLOCKED` with zero fabricated `PASS` results.
10. **Publication fidelity (`RT-10`):** Reject any claim that presents a local build or local ZIP archive (`productionDeployed: false`) as a completed live deployment.

## Execution Command
```bash
python3 .agents/skills/nigeriastack-reliability-gate/scripts/run_reliability_suite.py \
  --out docs/acceptance/evidence/reliability_test_suite_results.json
```
