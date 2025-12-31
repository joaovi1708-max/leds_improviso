import "./style.css";

function Table({ children }) {
  return (
    <div className="wrapper">
      <table className="table">{children}</table>
    </div>
  );
}

/* Seções */
Table.Head = ({ children }) => <thead className="thead">{children}</thead>;
Table.Body = ({ children }) => <tbody className="tbody">{children}</tbody>;
Table.Footer = ({ children }) => <tfoot className="tfoot">{children}</tfoot>;

/* Linha */
Table.Row = ({ children, ...props }) => (
  <tr className="linha" {...props}>
    {children}
  </tr>
);

/* Células */
Table.Th = ({ children, ...props }) => (
  <th className="cellHead textLight" {...props}>
    {children}
  </th>
);

Table.Td = ({ children, ...props }) => (
  <td className="cell texto" {...props}>
    {children}
  </td>
);

export default Table;
