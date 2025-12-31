import "./style.css";
import Radio from "@/componentes/ui/radio";
import { Modo, AtualizaModo, Atualizar, AtualizarValoresRange} from "@/js/main.js";
import Button from "@/componentes/ui/button";
import React, { useState, useEffect } from 'react';

export default function test() {

   const [brilho, setBrilho] = useState(128);
   const [grad, setGrad] = useState( Number((128 * (128 / 255 * (128 / 255))).toFixed(2)));
   const [tempo, setTempo] = useState(Math.round(5000 * (5000 / 10000 * (5000 / 10000))));

  return (
    <section className="test">
      <section className="content">
        <h1 className="subTitulo">Controle de leds esp01</h1>
        <div className="inputs">
          <label className="color">
            <span className="texto">Cor: </span>
            <input type="color" name="color" id="color" />
          </label>

          <label className="Luminosidade rangeLabel">
            <span className="texto info ">Brilho: <span className="texto brilhoTxt">{brilho}</span></span>
            <input
              type="range"
              name="range"
              id="rangeBrilho"
              min="0"
              max="255"
              className="inputRange"
              onChange={ () => setBrilho(AtualizarValoresRange()["brilho"])}
            />
          </label>

          <label className="Grad rangeLabel">
            <span className="texto info">Gradiente: <span className="texto gradTxt">{grad}</span></span>
            <input
              type="range"
              name="range"
              id="rangeGrad"
              min="0"
              max="255"
              className="inputRange"
              onChange={ () => setGrad(AtualizarValoresRange()["grad"])}
            />
          </label>

          <label className="time rangeLabel">
            <span className="texto info">Time: <span className="texto timeTxt">{tempo}</span></span>
            <input
              type="range"
              name="range"
              id="rangeTime"
              min="0"
              max="10000"
              className="inputRange"
              onChange={ () => setTempo(AtualizarValoresRange()["tempo"])}
            />
          </label>

          <ul className="menuList">
            <li className="iten">
              <Radio
                name="mode"
                id="mode1"
                onSelect={(e) => {
                  AtualizaModo(1);
                }}
                checked={true}
              >
                Solid Color
              </Radio>
            </li>
            <li className="iten">
              <Radio
                name="mode"
                id="mode2"
                onSelect={(e) => {
                  AtualizaModo(2);
                }}
              >
                Gradiente
              </Radio>
            </li>
            <li className="iten">
              <Radio
                name="mode"
                id="mode3"
                onSelect={(e) => {
                  AtualizaModo(3);
                }}
              >
                Solid color Time
              </Radio>
            </li>
          </ul>
        </div>

        <Button
          onClick={() => {
            Atualizar(Modo);
          }}
        >
          Atualizar
        </Button>

        <div className="consoleDiv">
          <label className="console">
            <textarea
              cols="50"
              rows="10"
              id="input_mensagem"
              className="input texto mensagem"
              required
            ></textarea>
          </label>
        </div>
      </section>
    </section>
  );
}
