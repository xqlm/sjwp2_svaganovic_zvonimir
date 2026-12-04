import { Termostat } from "./models/termostat.js";

const termostat = new Termostat(-10, 10, true);

// h1
const temp = document.querySelector(".temp");

// btns
const powerBtn = document.querySelector(".power-btn");
const increase = document.querySelector(".increase");
const decrease = document.querySelector(".decrease");
const showStateBtn = document.querySelector(".show-state");

function OnAppearing() {
  if (termostat.isOn) {
    powerBtn.textContent = "Isključi";
  } else {
    powerBtn.textContent = "Uključi";
  }
  InitHelpers();
}
OnAppearing();

//#region Helpers
function PowerHelper() {
  powerBtn.addEventListener("click", function () {
    if (termostat.isOn === true) {
      // Isključi
      termostat.isOn = false;
      powerBtn.textContent = "Uključi";
    } else if (termostat.isOn === false) {
      // Uključi
      termostat.isOn = true;
      powerBtn.textContent = "Isključi";
    }
    TempDisplayHelper(termostat.temperatura);
  });
}

function IncreaseHelper() {
  increase.addEventListener("click", function () {
    termostat.povecaj();
    TempDisplayHelper(termostat.temperatura);
  });
}

function DecreaseHelper() {
  decrease.addEventListener("click", function () {
    termostat.smanji();
    TempDisplayHelper(termostat.temperatura);
  });
}

function ShowStateHelper() {
  showStateBtn.addEventListener("click", function () {
    termostat.prikazStanja();
  });
}

function TempDisplayHelper(TempToDisplay) {
  temp.textContent = TempToDisplay + "°C";
  console.log(TempToDisplay);

}

//#endregion

function InitHelpers() {
  PowerHelper();
  IncreaseHelper();
  DecreaseHelper();
  ShowStateHelper();
  TempDisplayHelper(termostat.temperatura);
}
