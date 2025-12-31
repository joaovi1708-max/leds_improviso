import "./style.css";
import SearchElement from "@/componentes/ui/Search";
import Button from "@/componentes/ui/button";
import Dropdown from "@/componentes/ui/dropdown";
import { ACTIONS_MAP_FILTER } from "@/js/handlers/search/actionsMap";

export default function Search({
  placeholder = "barra de pesquisa",
  button = false,
  filtro = false,
}) {
  return (
    <section className="search">
      <div className="searchContent">
        <div className="contentInput">
          <SearchElement placeholder={placeholder} />
        </div>
        {button && (
          <Button
            icon={button.icon}
            size="gd"
            sizeIcon={30}
            onClick={button.onclick}
          >
            {button.label}
          </Button>
        )}
      </div>

      <div className="filtros">
        {filtro.map((item) => (
          filtro && <Dropdown key={item.id} dropdown={item} actionsMap={ACTIONS_MAP_FILTER}/>
        ))}
      </div>
    </section>
  );
}
