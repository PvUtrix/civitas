import { useState } from "react";
import { societies, money } from "./model";
type Series = {
  opening: number;
  joins: number[];
  exits: number[];
  satisfaction: number[];
  turnout: number[];
  wait: number[];
  renewables: number[];
  reasons: number[];
  baseIncome: number;
};
const series: Record<string, Series> = {
  Solaria: {
    opening: 810000,
    joins: [22000, 20000, 15000, 13000],
    exits: [12000, 16000, 28000, 40000],
    satisfaction: [77, 76, 72, 68],
    turnout: [60, 64, 68, 73],
    wait: [12, 13, 14, 16],
    renewables: [54, 55, 57, 58],
    reasons: [54, 23, 17, 6],
    baseIncome: 48000,
  },
  Aurora: {
    opening: 605000,
    joins: [17000, 19000, 23000, 32000],
    exits: [11000, 12000, 9000, 8000],
    satisfaction: [85, 87, 89, 90],
    turnout: [65, 67, 70, 74],
    wait: [8, 8, 7, 7],
    renewables: [75, 76, 79, 82],
    reasons: [18, 25, 43, 14],
    baseIncome: 56000,
  },
  Nordia: {
    opening: 492000,
    joins: [14000, 17000, 18000, 21000],
    exits: [8000, 9000, 9000, 10000],
    satisfaction: [88, 89, 91, 92],
    turnout: [69, 70, 72, 75],
    wait: [6, 5, 5, 4],
    renewables: [86, 88, 90, 93],
    reasons: [15, 19, 58, 8],
    baseIncome: 52000,
  },
  Liberta: {
    opening: 371000,
    joins: [14000, 12000, 15000, 18000],
    exits: [7000, 9000, 8000, 9000],
    satisfaction: [77, 79, 78, 81],
    turnout: [49, 52, 55, 54],
    wait: [14, 13, 12, 12],
    renewables: [51, 52, 54, 57],
    reasons: [26, 50, 12, 12],
    baseIncome: 61000,
  },
};
const count = (n: number) => n.toLocaleString("en-US");
export function Dashboard({ initial }: { initial: string }) {
  const [name, setName] = useState(initial),
    [q, setQ] = useState(3);
  const d = series[name],
    society = societies.find((s) => s.name === name)!;
  let members = d.opening;
  const periods = d.joins.map((joins, i) => {
    const start = members;
    members += joins - d.exits[i];
    return { start, end: members, joins, exits: d.exits[i] };
  });
  const period = periods[q],
    tax = Math.round(
      (((period.start + period.end) / 2) * d.baseIncome * society.rate) / 400,
    );
  return (
    <>
      <p className="lead">
        Explore fictional membership, public finances and service outcomes by
        society and quarter.
      </p>
      <section className="panel filters">
        <label>
          Reporting society
          <select value={name} onChange={(e) => setName(e.target.value)}>
            {societies.map((s) => (
              <option key={s.name}>{s.name}</option>
            ))}
          </select>
        </label>
        <label>
          Reporting quarter
          <select value={q} onChange={(e) => setQ(Number(e.target.value))}>
            {periods.map((_, i) => (
              <option key={i} value={i}>
                Q{i + 1} 2047
              </option>
            ))}
          </select>
        </label>
      </section>
      <div className="metrics">
        {[
          ["Active members", count(period.end)],
          ["Satisfaction", d.satisfaction[q] + "/100"],
          ["Voting turnout", d.turnout[q] + "%"],
        ].map(([label, value]) => (
          <div className="metric" key={label}>
            <div className="metriclabel">{label}</div>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <section className="panel">
        <h2>Membership trend</h2>
        <p>Quarter-end membership and movements through Q{q + 1}.</p>
        <div className="tablewrap">
          <table>
            <thead>
              <tr>
                {[
                  "Quarter",
                  "Joined",
                  "Left",
                  "Net change",
                  "Active members",
                ].map((t) => (
                  <th key={t}>{t}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {periods.slice(0, q + 1).map((p, i) => (
                <tr key={i}>
                  <th>Q{i + 1}</th>
                  <td>{count(p.joins)}</td>
                  <td>{count(p.exits)}</td>
                  <td>{count(p.joins - p.exits)}</td>
                  <td>{count(p.end)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="panel">
        <h2>Reasons for leaving</h2>
        <p>
          Illustrative distribution of the {count(period.exits)} departures in Q
          {q + 1}.
        </p>
        {["Political course", "Quality of life", "Tax", "Other"].map(
          (label, i) => (
            <div className="barrow" key={label}>
              <b>{label}</b>
              <div>
                <i style={{ width: d.reasons[i] + "%" }} />
              </div>
              <span>
                {d.reasons[i]}% · {count((period.exits * d.reasons[i]) / 100)}
              </span>
            </div>
          ),
        )}
      </section>
      <section className="panel">
        <h2>Quarterly public finances</h2>
        <p>
          Estimated from average opening and closing membership, annual taxable
          income of {money(d.baseIncome)} per member, and the {society.rate}%
          demo rate.
        </p>
        {[
          ["Estimated collections", tax],
          ["City services", tax * 0.4],
          ["State services", tax * 0.5],
          ["Solidarity fund", tax * 0.1],
        ].map(([k, v]) => (
          <div className="fact" key={k}>
            <b>{k}</b>
            <span>{money(Number(v))}</span>
          </div>
        ))}
      </section>
      <section className="panel">
        <h2>Service outcomes</h2>
        <div className="fact">
          <b>Median primary care wait</b>
          <span>{d.wait[q]} days</span>
        </div>
        <div className="fact">
          <b>Renewable electricity</b>
          <span>{d.renewables[q]}%</span>
        </div>
      </section>
    </>
  );
}
