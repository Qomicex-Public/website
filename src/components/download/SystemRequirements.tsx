export interface RequirementRow {
  os: string;
  arch: string;
  note?: string;
  minVersion: string;
  status: string;
  packageType: string;
}

export interface SystemRequirementsProps {
  title: string;
  headers: string[];
  rows: RequirementRow[];
}

export default function SystemRequirements({ title, headers, rows }: SystemRequirementsProps) {
  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold">{title}</h2>
      <table className="w-full border-y text-left text-sm text-muted-foreground max-md:block">
        <thead className="max-md:sr-only">
          <tr className="border-b">
            {headers.map(h => <th key={h} scope="col" className="py-2 pr-4 font-normal">{h}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-border max-md:block">
          {rows.map(p => (
            <tr key={p.os} className="align-top max-md:grid max-md:grid-cols-[1fr_auto] max-md:gap-y-1 max-md:py-4 md:[&>*]:py-3 md:[&>*]:pr-4">
              <th scope="row" className="font-semibold text-foreground max-md:text-base">{p.os}</th>
              <td className="col-span-2">
                <span className="md:hidden">{headers[1]}: </span>{p.arch}
                {p.note && <div className="mt-1 text-xs leading-relaxed">{p.note}</div>}
              </td>
              <td className="col-span-2"><span className="md:hidden">{headers[2]}: </span>{p.minVersion}</td>
              <td className="col-start-2 row-start-1 self-center">{p.status}</td>
              <td className="col-span-2"><span className="md:hidden">{headers[4]}: </span>{p.packageType}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
