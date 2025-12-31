import "./style.css";

export default function DropdownItem({ children}) {
  return (
    <li className="dropdown-item texto">
      {children}
    </li>
  );
}
