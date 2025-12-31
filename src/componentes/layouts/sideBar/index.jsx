import "./style.css";
import Button from "@/componentes/ui/button";
import Perfil from "@/componentes/ui/perfil";
import Radio from "@/componentes/ui/radio";
import { useState } from "react";

import {PAGES, OPT_MENU } from "@/js/constants/itensSideBar.js";
import { MENU_ACTIONS } from "@/js/handlers/sideBar/actionsMap.js";

export default function SideBar({currentPage, onChangePage}) {
  
  return (
    <section className="sideBar">
      <div className="content">

        <div className="superior subPart">

          <div className="logotipo">
            <div className="contentImg"></div>
            <div className="nameMarca subTitulo">Vallety Gerenciamento</div>
          </div>

          <ul className="menuList">
            {PAGES.map((item) => (
              <li key={item.id}>
                <Radio
                  name="sideBarMenu"
                  id={item.id}
                  selected={currentPage === item.id}
                  onSelect={() => onChangePage(item.id)}
                  icon={item.icon}
                >
                  {item.label}
                </Radio>
              </li>
            ))}
          </ul>
        </div>

        <ul className="inferior subPart">
          <li>
            <Button variant="capsula" pos="left" onClick={() => alert("Perfil")}>
              <Perfil />
            </Button>

          </li>
          {OPT_MENU.map((item) => (
            <li key={item.id}>
              <Button id={item.id} icon={item.icon} variant="static" onClick={MENU_ACTIONS[item.action]}>
                {item.label}
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
