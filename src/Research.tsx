import { useState } from "react";
import { GitPullRequest, ShieldCheck } from "lucide-react";
export function Research() {
  const [vote, setVote] = useState("");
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
