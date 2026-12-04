export class Termostat {
  constructor(temperatura, zadanaTemperatura, isOn) {
    this.temperatura = temperatura;
    this.zadanaTemperatura = zadanaTemperatura;
    this.isOn = isOn;
    if (zadanaTemperatura > temperatura) {
      let poruka = "Grijanje uključeno";
      alert(poruka);
    }
  }
  ukljuci() {
    this.isOn = true;
  }
  iskljuci() {
    this.isOn = false;
  }
  povecaj() {
    if (!this.isOn) {
      let poruka = "Termostat je isključen. Uključite ga da biste povećali temperaturu.";
      alert(poruka);
      return;
    }
    this.temperatura += 1;
  }
  smanji() {
    if (!this.isOn) {
      let poruka = "Termostat je isključen. Uključite ga da biste smanjili temperaturu.";
      alert(poruka);
      return;
    }
    this.temperatura -= 1;
  }
  prikazStanja() {
    let poruka;
    if (this.isOn) {
      poruka = `Trenutna temperatura je ${this.temperatura}°C, a zadana temperatura je ${this.zadanaTemperatura}°C. Termostat je uključen.`;
    }
    else {
      poruka = "termostat je isključen.";
    }
    console.log(poruka);
    alert(poruka);
  }
}