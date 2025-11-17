function render(html) {
    document.getElementById("contenedor").innerHTML = html;
}

function cargar(opcion){
    if(opcion==="presion") presionArterial();
    if(opcion==="temperatura") registrarTemperatura();
    if(opcion==="fiebre") contarFiebre();
    if(opcion==="triage") clasificarTriage();
    if(opcion==="spo2") repetirSPO2();
}

// 1 IF - Presión Arterial
function presionArterial() {
    render(`
        <h2>Presión Arterial</h2>
        <input id="sistolica" type="number" placeholder="Sistólica">
        <input id="diastolica" type="number" placeholder="Diastólica">
        <button onclick="procesarPresion()">Clasificar</button>
        <div class="output" id="out"></div>
    `);
}

function procesarPresion() {
    const s = parseInt(document.getElementById("sistolica").value);
    const d = parseInt(document.getElementById("diastolica").value);
    let clasif = "";
    if(s<120 && d<80) clasif="Normal";
    else if(s<130 && d<80) clasif="Elevada";
    else if(s<140 || d<90) clasif="HTA Grado 1";
    else clasif="HTA Grado 2";
    document.getElementById("out").innerHTML = `<b>Clasificación:</b> ${clasif}`;
}

// 2 FOR - Registrar temperaturas
function registrarTemperatura() {
    render(`
        <h2>Temperaturas de Pacientes</h2>
        <input id="cantidad" type="number" placeholder="Cantidad de pacientes">
        <button onclick="procesarTemperaturas()">Registrar</button>
        <div class="output" id="out"></div>
    `);
}

function procesarTemperaturas() {
    const n = parseInt(document.getElementById("cantidad").value);
    let temps = [];
    for(let i=0;i<n;i++){
        let t = parseFloat(prompt(`Ingrese temperatura del paciente #${i+1}`));
        if(!isNaN(t)) temps.push(t);
    }
    const promedio = temps.reduce((a,b)=>a+b,0)/temps.length;
    document.getElementById("out").innerHTML = `<b>Temperaturas:</b> ${temps.join(", ")}<br><b>Promedio:</b> ${promedio.toFixed(1)}°C`;
}

// 3 WHILE - Contar fiebre
let temperaturasFiebre = [];
function contarFiebre() {
    temperaturasFiebre = [];
    render(`
        <h2>Contar Pacientes con Fiebre</h2>
        <input id="temp" type="number" placeholder="Ingrese temperatura">
        <button onclick="agregarTempFiebre()">Agregar</button>
        <div class="output" id="out"></div>
    `);
}

function agregarTempFiebre() {
    const t = parseFloat(document.getElementById("temp").value);
    if(t===0){
        const fiebre = temperaturasFiebre.filter(x=>x>=38).length;
        document.getElementById("out").innerHTML = `<b>Total ingresadas:</b> ${temperaturasFiebre.length}<br><b>Con fiebre ≥38°C:</b> ${fiebre}`;
        return;
    }
    if(!isNaN(t)) temperaturasFiebre.push(t);
    document.getElementById("temp").value="";
}

// 4 SWITCH - Clasificación TRIAGE
function clasificarTriage() {
    render(`
        <h2>Clasificación TRIAGE</h2>
        <input id="codigo" type="number" placeholder="Código 1-4">
        <button onclick="procesarTriage()">Clasificar</button>
        <div class="output" id="out"></div>
    `);
}

function procesarTriage() {
    const c = parseInt(document.getElementById("codigo").value);
    let cat="";
    switch(c){
        case 1: cat="Rojo"; break;
        case 2: cat="Amarillo"; break;
        case 3: cat="Verde"; break;
        case 4: cat="Azul"; break;
        default: cat="Código inválido";
    }
    document.getElementById("out").innerHTML = `<b>TRIAGE:</b> ${cat}`;
}

// 5 DO WHILE - Saturación SpO2
let spo2Vals = [];
function repetirSPO2() {
    spo2Vals=[];
    render(`
        <h2>Saturación SpO2</h2>
        <input id="spo2" type="number" placeholder="Ingrese SpO2 (%)">
        <button onclick="agregarSPO2()">Agregar</button>
        <div class="output" id="out"></div>
    `);
}

function agregarSPO2() {
    let val = parseFloat(document.getElementById("spo2").value);
    if(isNaN(val)) return;
    let cont="";
    do {
        spo2Vals.push(val);
        cont = prompt("¿Desea registrar otro valor? (si/no)").toLowerCase();
        if(cont==="si") val = parseFloat(prompt("Ingrese SpO2 (%)"));
    } while(cont==="si");

    const promedio = spo2Vals.reduce((a,b)=>a+b,0)/spo2Vals.length;
    document.getElementById("out").innerHTML = `<b>Valores:</b> ${spo2Vals.join(", ")}<br><b>Promedio:</b> ${promedio.toFixed(1)}%`;
}
