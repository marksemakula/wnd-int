interface DataTableProps {
  readonly caption: string
  readonly columns: readonly string[]
  /** Column widths in per cent, in the same order as the columns. */
  readonly widths: readonly number[]
  readonly rows: readonly (readonly string[])[]
}

export function DataTable({ caption, columns, widths, rows }: DataTableProps) {
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label={caption}>
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={column} scope="col" className="cell-head" style={{ width: `${widths[index]}%` }}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...details]) => (
            <tr key={[name, ...details].join('|')}>
              <th scope="row" className="cell-name">{name}</th>
              {details.map((detail) => <td key={detail} className="cell">{detail}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
