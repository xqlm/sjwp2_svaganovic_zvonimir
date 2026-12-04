export class Device {
    constructor(naziv, proizvodac, godProizvodnje, ispravnost) {
        this.naziv = naziv;
        this.proizvodac = proizvodac;
        this.godProizvodnje = godProizvodnje;
        this.ispravnost = ispravnost;
    }
    PrikaziPodatke() {
        return `Naziv: ${this.naziv}, Proizvodac: ${this.proizvodac}, Godina proizvodnje: ${this.godProizvodnje}, Ispravnost: ${this.ispravnost}`;
    }
    PromijeniStanjeIspravnosti(novoStanje) {
        this.ispravnost = novoStanje;
    }
}
