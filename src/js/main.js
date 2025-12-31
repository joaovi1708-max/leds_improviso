const ESP_URL = "http://esp01.local/led";
export let Modo = 1;

export function AtualizaModo(value) {
  Modo = value;
  console.log("modo atualizado: " + Modo);
}


export function AtualizarValoresRange() {
 const grad = gradGet();
 const  brilho = brilhoGet();
  const tempo = getTime();

  return {
    "grad": grad,
    "brilho": brilho,
    "tempo": tempo,
  };
}

async function enviar(body) {
  console.log(body);

  try {
    const res = await fetch(ESP_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    console.log("Resposta do ESP:", data);
    consoleTxt(`resposta: ${JSON.stringify(data)}`);
  } catch (err) {
    console.error("Erro ao enviar para ESP:", err);
    consoleTxt(`erro: ${err}`);
  }
}

export function Atualizar(modo) {
  switch (modo) {
    case 1:
      console.log("Modo 1 ativado: solidMode");
      solidMode();
      break;
    case 2:
      console.log("Modo 2 ativado: gradienteMode");
      gradienteMode();
      break;
    case 3:
      console.log("Modo 3 ativado: solidTimeMode");
      solidTime();
      break;
    default:
      console.log("Modo desconhecido");
  }
}

// modo 1
function solidMode() {
  const cor = color();
  const brilho = brilhoGet();

  const body = {
    brilho: brilho,
    ledR: cor["R"],
    ledG: cor["G"],
    ledB: cor["B"],
    modo: 1,
  };

  enviar(body);
}

// modo 2 guei mode
function gradienteMode() {
  const brilho = brilhoGet();
  const grad = gradGet();
  const tempo = getTime();

  const body = {
    brilho: brilho,
    modo: 2,
    grad: grad,
    tempo: tempo,
  };

  enviar(body);
}

//modo 3 solid time
function solidTime() {
  const brilho = brilhoGet();
  const grad = gradGet();
  const tempo = getTime();

  const body = {
    brilho: brilho,
    modo: 3,
    grad: grad,
    tempo: tempo,
  };

  enviar(body);
}

function getTime() {
  const timeInput = document.querySelector("#rangeTime");

  const inteiro = Number(timeInput.value);
  return Math.round(inteiro * (inteiro / 10000 * (inteiro / 10000)));
}

function brilhoGet() {
  const inputBrilho = document.querySelector("#rangeBrilho");
  return Number(inputBrilho.value);
}

function gradGet() {
  const gradInput = document.querySelector("#rangeGrad");

   const inteiro = Number(gradInput.value);
  return Number((inteiro * (inteiro / 255 * (inteiro / 255))).toFixed(2));
}

function color() {
  const inputColor = document.querySelector("#color");

  const hex = inputColor.value;
  const cleanHex = hex.replace("#", "");

  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);

  return {
    R: r,
    G: g,
    B: b,
  };
}

function consoleTxt(texto) {
  const consoleText = document.querySelector("#input_mensagem");
  if (consoleText) consoleText.value += `${texto}\n`;
}
