# From the Civitas prototype to a global federation

**First milestone.** A reader opens Solaria’s public-expression decision while the original Civitas site and GitHub are offline. A second operator serves the policy, its amendment history and the evidence of who approved that version. The reader can tell whether the copy is current, stale or disputed. This is a small enough milestone to demonstrate and a substantial enough one to expose who actually controls the system.

**Starting point.** The published 2047 simulation has four fictional societies. One repository holds their policy histories, one Pages site distributes the app, and the browser stores demo membership, priorities and stewardship ballots. The dashboard uses sample aggregates. Git preserves edits. Participants still depend on the publisher to identify the authoritative version of a decision. [Prototype](https://pvutrix.github.io/civitas/) · [Existing policy records](docs/policy-history/)

**Agreed principles.** People can choose and leave a society. Membership, residence and territorial stewardship are distinct. Public rules are inspectable. Fundamental rights survive a transfer and a majority vote. **Proposed design.** Independent operators run compatible software under a shared, limited protocol. All phases, roles, thresholds and time estimates below are proposals for review. The demo confers no citizenship, tax status or territorial authority. [Manifesto](docs/manifesto.md) · [Rights baseline](docs/universal-human-rights.md)

## What each participant controls

| Participant | Authority and responsibility | How another participant can check or replace it |
| --- | --- | --- |
| Society | Maintains its charter, public policy repository, approval procedure and private membership service. Publishes signed releases with a sequence number, predecessor digest and effective date. | Readers check the approval evidence against the charter in force at the time. Mirrors preserve historical releases, including superseded decisions. |
| Member | Chooses a client, keeps value rankings locally, and consents to disclosing the minimum claims needed for a service. Can export a receipt, recover access and appeal a decision. | A second client can import the receipt and show its issuer, status and terms. A staffed recovery route serves people who lose a device. |
| Directory or mirror | Advertises societies and serves public releases. Several organizations can curate different directories. | A client can add a society directly using a trusted invitation or fingerprint, compare independent directories, and change mirror. Directory removal cannot cancel membership. |
| Federation and rights reviewers | Maintain protocol compatibility and a transparent process for admitting or suspending issuers. Independent reviewers hear rights complaints and publish redacted outcomes. | Publish mandates, funding, terms of office, conflicts, reasons for suspension and routes of appeal. A society can change its operator while members retain access to records and remedies. |

GitHub remains a publication channel for Government as Code. Public releases must also be retrievable by digest from an independently hosted mirror. Private credentials, ballots, appeals and case files belong in access-controlled stores with defined retention. Replicating them worldwide would make correction, confidentiality and deletion harder. Each society orders its own decisions. Cross-society transfers need agreement from the parties involved. The first experiment requires neither a global transaction ledger nor a token.

## Delivery sequence

Advance on demonstrated results. The named leads are roles to recruit. Each phase should leave a usable system even if the next one takes years.

| Phase | Lead and deliverable | Evidence required to advance |
| --- | --- | --- |
| 1 · Replicate public policy | Maintainers and a second operator publish a versioned policy format, a signed release, a verifier and two independently administered mirrors. Separate the 2047 decision date from the actual publication date. | A clean client, given a previously trusted society key, verifies two successive releases of a society’s policy history with the original host unavailable. A changed file is rejected. An old valid copy displays its freshness limit. |
| 2 · Federate independent operators | Community operators publish discovery manifests, trust and key-rotation rules, protocol fixtures, upgrade procedures and portable deployment instructions. Invite another team to build a reader from the written specification. | Two implementations agree on the same fixtures. Three operators across two hosting providers demonstrate discovery, key rotation and a compatible upgrade. One leaves and the other two continue without the founder’s accounts, DNS or signing keys. |
| 3 · Make membership portable | Two voluntary communities and an accessibility lead prototype join, export, transfer, exit, recovery and appeal using fictional identities. Define who issues each claim and why a receiving community accepts it. | A member switches client and community while keeping residence. An interrupted transfer resumes exactly once. A lost-device exercise and an assisted, low-bandwidth exit both succeed. Reviewers inspect a denied transfer and can correct it. |
| 4 · Pilot a service with volunteers | Community representatives, a service operator and an independent rights reviewer select one low-stakes benefit, such as access to a shared course. Agree consent, data retention, eligibility, funding, service continuity and an end date before enrollment. | Participants can obtain the benefit, challenge a denial, withdraw and export their records. Publish aggregate completion, appeals, accessibility findings and cost per participant. Exercise the funded wind-down plan before extending the pilot. |
| 5 · Expand across regions | Regional partners introduce local-language clients, independent hosting, support hours, accessible enrollment and locally reviewed data-handling rules. Run simulated budget allocation and stewardship alongside providers to compare outcomes. | A new region joins from the published materials. Independent local reviewers validate translations of operative terms. A region-wide outage exercise meets the recovery targets below. Residents validate the stewardship consent and handover process. |
| 6 · Pursue institutional recognition | Participating communities, public authorities, resident representatives and independent counsel examine treaty-based mobility, residence-independent membership, intergovernmental finance and a planetary rights institution. | Each real-world power has an identified competent authority, documented agreement, jurisdiction, appeal route and funded continuity plan. Until those exist, the corresponding feature stays a simulation. Universal access remains the goal of any transitional eligibility scheme. |

## Failure drills before expansion

Run these on synthetic records first. Publish the observed outage duration, missing records, affected functions, recovery owner and outstanding defects. The figures below are **illustrative pilot targets** for the operators to challenge.

| Exercise | Expected behavior and evidence |
| --- | --- |
| Primary host, domain or maintainer disappears | A reader with a trusted bootstrap copy reaches a separately administered mirror. Restore public reads within one hour with zero missing acknowledged policy releases. Acknowledge publication only after two independent copies exist. Test a fresh installation as well as an existing client. |
| Sites lose contact during a transfer | Keep the existing service active while the transfer is pending. Both parties use the same transfer ID and can retry or cancel before commitment. Reconcile receipts on reconnection. The exercise ends with one agreed outcome, no duplicate charge and a clear explanation for the member. |
| Two different releases claim the same policy sequence | Retain both versions and their evidence, display the dispute and pause decisions that depend on the contested rule. A designated review body records a reasoned resolution. Clients can trace both branches and the correction. |
| A signing key or a member’s device is lost | Independently authorized custodians rotate the society key and publish the recovery record. Members recover through a separate, accessible process. Test old, new and offline clients. An offline client shows its last status check and defers actions that need current authorization. |
| A private operator loses a region | Restore encrypted backups under an independent custodian’s control. Proposed targets are four hours to resume the pilot service and at most fifteen minutes of private draft data loss. Reconcile all acknowledged transfers against durable receipts before resuming writes. |
| An operator excludes a group or runs out of funds | Reviewers can hear a complaint outside that operator. Rehearse a funded service handover, record export and notification in the member’s language. Publish the outcome and suppress small-group statistics that could identify participants. |

## The first 90 days

This is a proposed work budget for the **public-policy milestone**. Recruitment of an independent operator is the critical dependency.

1. **Days 1–15 · Agree on one example.** A maintainer and an independent community reviewer select Solaria’s two existing decisions. Write down who may approve the next fictional amendment, how a client first trusts that authority, and exactly what the receipt should show. Publish a data inventory and invite civic, economic, legal and technical criticism.
2. **Days 16–40 · Produce a release.** Specify the manifest, canonical encoding, signing and rotation procedure. Publish fixtures for valid, stale, superseded and conflicting decisions. Implement a release command and an offline verifier. Keep the current static app usable during development.
3. **Days 41–65 · Hand the instructions to someone else.** A second operator deploys a mirror under a separate account, domain and provider. Add source, signer, effective date and freshness to the existing policy timeline. Record every step that still requires the original maintainer.
4. **Days 66–90 · Run the outage in public.** Test loss of the origin, conflicting releases and restore from a clean machine. Publish the fixture set, observed results, unresolved dependencies and recurring operator cost in Git. If independent verification fails, repeat this milestone before adding membership data.

## Decisions that remain open

| Question | Evidence needed and who should decide |
| --- | --- |
| Who can recognize a society, change protocol rules or suspend an issuer? | Founding communities should compare voting models, capture risks, minority protections, a contested suspension and an appeal. Give emergency measures an expiry date. |
| How can a person participate once in a ballot while retaining privacy across societies? | Credential and election specialists should test eligibility, duplicate enrollment, coercion, revocation and assisted recovery separately. Keep ballot choices separate from identity records. A credential format alone cannot settle eligibility. |
| Who pays for exit, appeals and essential services after a provider fails? | Publish operating costs for mirrors, support, independent review and recovery. Model contributions and solidarity funding through a membership decline. Agree who holds reserves and who can release them. |
| Which functions can travel across borders? | Local partners and affected residents should document applicable authority, language, service obligations and remedies for each pilot. Real tax collection, citizenship recognition and territorial mandates require separate decisions. |
| What happens when a community forks or rejects a rights judgment? | Communities and independent rights advocates should rehearse a disputed fork. Specify how members identify successors, retrieve earlier records and receive services while recognition is contested. |

For implementation research, evaluate TUF’s release freshness and key-management model for public distribution, SLSA provenance for software builds, W3C Verifiable Credentials for portable claims, and WCAG 2.2 for accessible client flows. Each addresses a different test in this roadmap. These are candidates for evaluation. [TUF security model](https://theupdateframework.io/docs/security/) · [SLSA provenance](https://slsa.dev/spec/v1.2/provenance) · [W3C credential model](https://www.w3.org/TR/vc-data-model-2.0/) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
