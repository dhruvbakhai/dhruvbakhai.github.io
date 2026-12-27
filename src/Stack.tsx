// One order travelling through the three layers of a product. The screen, routes and columns come
// from TableServe. Each step lights up in turn, with CSS only.
const routes = [
  ['POST', '/orders'],
  ['GET', '/branches/:id/orders'],
  ['POST', '/bill/pay'],
]

const rows = [
  ['41', 'T2', 'PREPARING', '48000'],
  ['42', 'T3', 'ACCEPTED', '12000'],
  ['43', 'T4', 'PLACED', '24000'],
]

export function Stack() {
  return (
    <div className="stack" role="img" aria-label="An order moving from the interface, through the API, to the database">
      <div className="scene" aria-hidden="true">
        <div className="layer data">
          <p>orders</p>
          <table>
            <thead><tr><th>number</th><th>table</th><th>status</th><th>paise</th></tr></thead>
            <tbody>
              {rows.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
        <div className="layer api">
          {routes.map(([method, path]) => (
            <p key={path}><b>{method}</b> {path}</p>
          ))}
        </div>
        <div className="layer screen">
          <img src="./shots/tableserve-kitchen.jpg" width="1600" height="790" alt="" />
        </div>
      </div>
      <ul aria-hidden="true">
        <li><b>Interface</b> React, Next.js, Vue</li>
        <li><b>API</b> Node.js, Express, NestJS</li>
        <li><b>Database</b> PostgreSQL, MongoDB</li>
      </ul>
    </div>
  )
}
