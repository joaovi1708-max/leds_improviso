import "./style.css";

export default function Status({ status, children }) {
  const classStatus = {
    "Em estoque": "good",
    "Baixo estoque": "medium",
    "Sem estoque": "bad",
  };

  return (
    <section className="status">
      <span className={`statusContent ${classStatus[status]}`}>
        <span className="bullet" />
        {children}
      </span>
    </section>
  );
}
