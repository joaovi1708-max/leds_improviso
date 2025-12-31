import "./style.css";

export default function DropdownMenu({ open, children }) {

  return (
    <ul className={`dropdown-menu dropdown-menu-${open ? "aberto" : "fechado"}`} >
      {children}
    </ul>
  );
}
