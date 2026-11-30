import { useState } from "react";
import { GitPullRequest, ShieldCheck } from "lucide-react";
export function Research({ page }: { page: string }) {
  const [vote, setVote] = useState("");
  if (page === "dashboard")
    return (
      <>
        <p className="lead">
          Illustrative quarterly figures for Solaria’s civic services.
        </p>
        <section className="panel">
          <h2>Membership trend</h2>
          <p>Active members in thousands · 2047</p>
          {[820, 824, 811, 784].map((n, i) => (
            <div className="barrow" key={n}>
              <b>Q{i + 1}</b>
              <div>
                <i style={{ width: (n / 900) * 100 + "%" }} />
              </div>
              <span>{n}k</span>
            </div>
          ))}
        </section>
        <section className="panel">
          <h2>Member feedback</h2>
          <p>Sample satisfaction score · 68/100</p>
          <p>
            Reported reasons for exit include political course (54%), quality of
            life (23%), taxes (17%) and other reasons (6%). Membership changes
            alone cannot establish the cause.
          </p>
        </section>
      </>
    );
  if (page === "territory")
    return (
      <>
        <p className="lead">
          Compare two fictional proposals for stewardship of the Vale district.
        </p>
        {[
          [
            "Vale Residents’ Cooperative",
            "A resident-elected board would oversee water, transit and housing services.",
          ],
          [
            "Green Basin Partnership",
            "A service cooperative would restore wetlands and maintain the district’s public infrastructure.",
          ],
        ].map(([t, p]) => (
          <section className="panel" key={t}>
            <div className="micro eyebrow">ILLUSTRATIVE PROPOSAL</div>
            <h2>{t}</h2>
            <p>{p}</p>
          </section>
        ))}
        <section className="panel">
          <h2>What residents would decide</h2>
          <p>
            The agreed principle separates stewardship, residence and
            membership. Resident consent and uninterrupted public services are
            proposed selection criteria. Land rights, dispute resolution and
            enforcement remain open questions.
          </p>
        </section>
      </>
    );
  return (
    <>
      <p className="lead">
        Inspect a fictional public repository and deliberate on a proposed
        change.
      </p>
      <section className="panel">
        <div className="micro eyebrow">
          <ShieldCheck size={15} /> SIMULATED VERIFIED RELEASE
        </div>
        <h2>aurora / public-governance</h2>
        <p>
          Release v2.4 · Sample signed build and deployment attestation. The
          agreed vision gives every state a public repository, inspectable
          deployment and citizen participation.
        </p>
        <p>
          Proposed controls include rights review, reproducible builds,
          independent audits and human appeals. Voting thresholds and
          verification standards remain open.
        </p>
      </section>
      <section className="panel">
        <div className="micro eyebrow">
          <GitPullRequest size={16} /> PROPOSAL 018
        </div>
        <h2>Publish the public services audit</h2>
        <p>
          Release aggregate quarterly service measures while protecting private
          records.
        </p>
        <div className="votes">
          {["Support", "Oppose"].map((v) => (
            <button
              aria-pressed={vote === v}
              className={vote === v ? "primary" : "secondary"}
              key={v}
              onClick={() => setVote(v)}
            >
              {v}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          {vote
            ? "Your session vote · " + vote
            : "Voting is simulated for this visit."}
        </p>
      </section>
    </>
  );
}
