// =================================================
// RELOJ EN VIVO
// =================================================
function updateClock(){
  const now = new Date();
  const clock = document.getElementById("clock");
  if(clock){
    clock.innerText = now.toLocaleTimeString();
  }
}
setInterval(updateClock,1000);
updateClock();


// =================================================
// DOBLE CONFIRMACION GLOBAL BOTONES
// =================================================
let currentAction = null;

const modal = document.getElementById("confirmModal");
const modalText = document.getElementById("modalText");

document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", function(){

    currentAction = this.innerText;

    modalText.innerText =
      "¿Seguro que deseas ejecutar: " + currentAction + "?";

    modal.style.display = "flex";
  });
});


// =================================================
// CONFIRMAR ACCION
// =================================================
document.getElementById("confirmYes").onclick = function(){

  modal.style.display = "none";

  if(currentAction.includes("ENFRIAR")){
      mostrarSelectorTemperatura();
      return;
  }

  if(confirm("Confirmación final requerida para: " + currentAction)){

      if(currentAction.includes("EMERGENCIA")){
        alert("🚨 PARADA DE EMERGENCIA ACTIVADA");
      }
      else{
        alert("Acción ejecutada: " + currentAction);
      }
  }
};


// =================================================
// CANCELAR MODAL
// =================================================
document.getElementById("confirmNo").onclick = function(){
  modal.style.display = "none";
};


// =================================================
// MOSTRAR SELECTOR TERMOMETRO
// =================================================
function mostrarSelectorTemperatura(){

  const texto = document.getElementById("tempValue").innerText;
  const tempActual = parseFloat(texto);

  if(tempActual <= 4){
    alert("Temperatura ya en rango frío.");
    return;
  }

  document.getElementById("selectorTempPanel").style.display="block";

  actualizarTermometroSelector();
}


// =================================================
// SLIDER TERMOMETRO VISUAL
// =================================================
const slider = document.getElementById("tempSlider");
if(slider){
  slider.addEventListener("input", actualizarTermometroSelector);
}

function actualizarTermometroSelector(){

  const sliderVal = document.getElementById("tempSlider").value;
  const fill = document.getElementById("selectorThermo");

  fill.style.height = (sliderVal * 10) + "px";

  document.getElementById("selectorTempText").innerText =
    sliderVal + "°C";
}


// =================================================
// CONFIRMAR TEMPERATURA OBJETIVO
// =================================================
function confirmarTemp(){

  const target = parseFloat(document.getElementById("tempSlider").value);
  const texto = document.getElementById("tempValue").innerText;
  const actual = parseFloat(texto);

  if(target >= actual){
    alert("La temperatura objetivo debe ser menor que la actual.");
    return;
  }

  if(target < 0){
    alert("Temperatura fuera de rango seguro.");
    return;
  }

  if(confirm("Confirmar enfriamiento hasta " + target + "°C ?")){
    document.getElementById("selectorTempPanel").style.display="none";
    activarEnfriamiento(actual,target);
  }
}


// =================================================
// ENFRIAMIENTO DINAMICO
// =================================================
function activarEnfriamiento(tempInicial,target){

  const panel = document.getElementById("coolingPanel");
  const thermo = document.getElementById("thermoFill");
  const tempDisplay = document.getElementById("targetTemp");
  const tempMetric = document.getElementById("tempValue");

  panel.style.display="block";

  let temp = tempInicial;

  const interval = setInterval(()=>{

    if(temp > target){

      let velocidad = 0.5;
      if(temp > 15) velocidad = 1;
      if(temp > 25) velocidad = 1.5;

      temp -= velocidad;

      if(temp < target) temp = target;

      thermo.style.height = (temp * 3) + "px";

      tempDisplay.innerText = temp.toFixed(1)+"°C";
      tempMetric.innerText = temp.toFixed(1)+" °C";

    } else {

      clearInterval(interval);
      alert("✔ Temperatura objetivo alcanzada.");

    }

  },400);
}
