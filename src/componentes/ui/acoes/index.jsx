import "./style.css";
import Button from "@/componentes/ui/button";
import { TABLE_ACTIONS } from "@/js/handlers/tables/actionsMap.js";

export default function Action({ actions, children }) {
  return (
    <section className="actions">

      {actions.map((item) => (
        <Button id="btn" variant="capsula" key={item.id} icon={item.icon} onClick={TABLE_ACTIONS[item.action]} sizeIcon={20}></Button>
      ))}

    </section>
  );
}
