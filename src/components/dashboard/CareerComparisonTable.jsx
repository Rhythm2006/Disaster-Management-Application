function CareerComparisonTable({ rows }) {
  if (!rows.length) return null;

  const headers = Object.keys(rows[0]);

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '640px' }}>
        <thead>
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                style={{
                  textAlign: 'left',
                  padding: '0.75rem',
                  borderBottom: '1px solid rgba(255,255,255,0.24)',
                  color: '#ffffff'
                }}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx}>
              {headers.map((key) => (
                <td key={`${idx}-${key}`} style={{ padding: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.1)', color: '#d7dbea' }}>
                  {row[key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CareerComparisonTable;
