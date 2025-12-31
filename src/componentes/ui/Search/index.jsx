import "./style.css";
import { Search } from 'lucide-react';

export default function SearchElement({ placeholder }) {
  return (
    <label className="Search texto">
      <div className="icon ">
        <Search size={22} strokeWidth={1.5}/>
      </div>
      <input
        type="search"
        name="Pesquisa"
        id="SearchInput"
        className="texto"
        placeholder={placeholder}
      />
    </label>
  );
}
