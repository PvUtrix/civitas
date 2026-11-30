import { money } from "./model";
const stateShares: Record<string, number[]> = {
  Aurora: [16, 12, 6, 7, 5, 4],
  Nordia: [21, 13, 4, 4, 5, 3],
  Liberta: [12, 9, 8, 6, 6, 9],
  Solaria: [14, 10, 12, 6, 4, 4],
};
export function Budget({ society, tax }: { society: string; tax: number }) {
  const groups = [
    {
      name: "City",
      items: [
        "Housing and neighbourhoods",
        "Transit and roads",
        "Water and sanitation",
        "Emergency services",
      ],
      shares: [12, 12, 10, 6],
    },
    {
      name: "State",
      items: [
        "Healthcare",
        "Education",
        "Defence",
        "Justice",
        "Environment",
        "Research and enterprise",
      ],
      shares: stateShares[society],
    },
    {
      name: "Solidarity fund",
      items: ["Income support", "Disaster relief"],
      shares: [7, 3],
    },
  ];
  return (
    <section className="panel">
      <h2>Where your tax goes</h2>
      <p>
        Illustrative annual spending in USD. Each percentage is a share of your
        total tax contribution.
      </p>
      <div className="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Service</th>
              <th>Share of tax</th>
              <th>Annual amount</th>
            </tr>
          </thead>
          {groups.map((g) => (
            <tbody key={g.name}>
              <tr className="group-head">
                <th colSpan={3}>
                  {g.name} · {g.shares.reduce((a, b) => a + b)}%
                </th>
              </tr>
              {g.items.map((item, i) => (
                <tr key={item}>
                  <td>{item}</td>
                  <td>{g.shares[i]}%</td>
                  <td>{money((tax * g.shares[i]) / 100)}</td>
                </tr>
              ))}
            </tbody>
          ))}
          <tfoot>
            <tr>
              <th>Total</th>
              <th>100%</th>
              <th>{money(tax)}</th>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}
