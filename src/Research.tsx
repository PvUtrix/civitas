import { useState } from "react";
import { GitPullRequest, ShieldCheck } from "lucide-react";
import { societies } from "./model";
import aurora from "../docs/policy-history/aurora.json";
import nordia from "../docs/policy-history/nordia.json";
import liberta from "../docs/policy-history/liberta.json";
import solaria from "../docs/policy-history/solaria.json";

const records: Record<string, typeof aurora> = {
  aurora,
  nordia,
  liberta,
  solaria,
};
const repo = "https://github.com/PvUtrix/civitas";

export function Research({ country }: { country: string }) {
  const slug = country.toLowerCase();
  const file = "docs/policy-history/" + slug + ".json";
  const decisions = [...records[slug]].sort((a, b) =>
    b.date.localeCompare(a.date),
  );
  const [vote, setVote] = useState("");
  return (
    <>
      <p className="lead">
        Trace each society’s fictional policy decisions and inspect the
        underlying records in Git.
      </p>
      <section className="panel">
        <label>
          Society
          <select
            aria-label="Policy history society"
            value={country}
            onChange={(e) => {
              location.hash = "code/" + e.target.value;
            }}
          >
            {societies.map((s) => (
              <option key={s.name}>{s.name}</option>
            ))}
          </select>
        </label>
        <h2>{country} policy history</h2>
        <p>
          Dates follow the fictional 2047 scenario. Git records when the
          examples were edited.
        </p>
        <p>
          <a className="inline-link" href={repo + "/blob/main/" + file}>
            View source record
          </a>{" "}
          ·{" "}
          <a className="inline-link" href={repo + "/commits/main/" + file}>
            View Git history
          </a>
        </p>
        <ol className="policy-timeline">
          {decisions.map((d) => (
            <li key={d.id}>
              <div className="micro eyebrow">
                <time dateTime={d.date}>{d.date}</time> · {d.id} · {d.outcome}
              </div>
              <h3>{d.title}</h3>
              <p>{d.decision}</p>
              <p>
                <strong>Rationale</strong> · {d.reason}
              </p>
            </li>
          ))}
        </ol>
      </section>
      {country === "Aurora" && (
        <>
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
              Release aggregate quarterly service measures while protecting
              private records.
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
      )}
    </>
  );
}
