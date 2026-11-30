# Government as Code
Agreed vision: every state has a public GitHub repository containing its digitized governance functions and infrastructure. Terraform provisions its government cloud; the public can inspect the code and verify that the deployed system corresponds to it. Citizens can propose changes and vote before adoption. This applies to all states.

Proposed architecture: versioned laws and policy rules; public service APIs and workflows; infrastructure as code; issue discussions and pull requests; citizen deliberation and voting; rights review; automated tests; signed releases; reproducible builds; deployment attestations and independent audits. Terraform alone cannot prove runtime integrity. Private records, credentials and secrets remain protected. Human appeal and review are necessary where automated decisions affect rights.

The planetary rights baseline cannot be removed by a society's majority vote. Exact governance, voting thresholds, institutional enforcement and technical standards remain open.

## Example policy records

[Browse the policy histories in the prototype](https://pvutrix.github.io/civitas/#code/Solaria) or inspect the [four society records](policy-history/). The prototype reads these JSON files at build time. Each entry includes a stable decision ID, a fictional date, an outcome, the decision and its rationale. To record a later decision, append an entry to the relevant file and commit the change. Cite the earlier decision ID when an amendment or review concerns an existing policy.

The first revision contains one decision per society. The following revision adds a later decision to each file, so GitHub’s file history shows exactly what changed. Commit timestamps describe publication work. The 2047 dates belong to the simulation.
