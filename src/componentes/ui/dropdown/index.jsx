import "./style.css";
import DropdownMenu from "@/componentes/ui/dropdown/dropdownMenu";
import DropdownItem from "@/componentes/ui/dropdown/dropdownItem";
import Button from "@/componentes/ui/button";
import { ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export default function Dropdown({ dropdown, actionsMap}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!dropdown) return null;
  return (
    <div className="dropdown" ref={ref}>
      <span className="label texto" onClick={() => setOpen((prev) => !prev)}>
        {dropdown.label}
        
        <ChevronDown size={18} strokeWidth={1.5} className={`chevron chevron-${open ? "aberto" : "fechado"}`} />
      </span>

      <DropdownMenu open={open}>
        {dropdown.options.map((item) => (
          <DropdownItem key={item.id} >

            <Button onClick={actionsMap[item.action] ? actionsMap[item.action] : console.log("sem action")} variant="capsula" pos="left">
            <div className="contentBtn">
              {item.label}
            </div>
            </Button>

          </DropdownItem>
        ))}
      </DropdownMenu>
    </div>
  );
}
