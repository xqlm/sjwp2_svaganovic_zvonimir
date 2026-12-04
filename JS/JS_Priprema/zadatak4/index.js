import { Device } from "./models/Device.js";

const uredaji = [
    new Device("Laptop", "Dell", 2024, true),
    new Device("Printer", "HP", 2022, true),
    new Device("Monitor", "Samsung", 2023, false),
    new Device("Router", "TP-Link", 2021, true),
];

function SortDevicesByIspravnost() {
    uredaji.sort((a, b) => Number(a.ispravnost) - Number(b.ispravnost));
}

SortDevicesByIspravnost();

const container = document.querySelector(".container");
display(uredaji);

const button = document.querySelector(".filter");
FilterDevices(uredaji);

const refreshButton = document.querySelector(".reset");
refreshButton.addEventListener("click", () => {
    display(uredaji);
});

function ApplyEventHandlers() {
    const promjenaBtns = document.querySelectorAll(".promjena");
    promjenaBtns.forEach(btn => {
        btn.addEventListener("click", function () {
            let classlist = this.classList;
            let index = classlist[1];
            let ispravnost = !uredaji[index].ispravnost;
            console.log(index, ispravnost);

            PromjenaIspravnosti(index, ispravnost);
        })
    });
}

function display(uredaji) {
    container.innerHTML = uredaji.map((u, index) => `
            <article>
                <h2>${u.naziv}</h2>
                <span>Proizvodac: ${u.proizvodac}</span>
                <span>Godina proizvodnje: ${u.godProizvodnje}</span>
                <span>Ispravnost: ${u.ispravnost ? "Ispravan" : "Neispravan"}</span>
                <button class="promjena ${uredaji.indexOf(u)}">Promjena ispravnosti</button>
            </article>
        `).join("");
    ApplyEventHandlers();
}

function FilterDevices(uredaji) {
    button.addEventListener("click", () => {
        const filteredDevices = uredaji.filter((uredaj) => uredaj.ispravnost === false);
        display(filteredDevices);
    });
}

function PromjenaIspravnosti(index, ispravnost) {
    uredaji[index].PromijeniStanjeIspravnosti(ispravnost);
    SortDevicesByIspravnost();
    display(uredaji);
}