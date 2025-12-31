import "./style.css";
import { ICONS } from "@/js/constants/icons";
import { useState } from "react";


export default function Radio({
  children,
  id,
  selected,
  onSelect,
  icon,
  sizeIcon = 20,
  name,
  checked = false,
}) {
  const Icon = ICONS[icon] || null;
  return (
    <label htmlFor={id} className="radio">
      <span className="texto span">
        {Icon && <Icon className="icon" size={sizeIcon} strokeWidth={1.65} />}
        {children}
      </span>

      <input
        type="radio"
        name={name}
        id={id}
        checked={selected}
        onChange={onSelect}
        className="radioHidden"
        defaultChecked={checked}
      />
    </label>
  );
}
