const costo_base = 100;

let nombre;
let destino;
let historial = [];

document.getElementById("btnCalcular").addEventListener("click", calcularViaje);


function elementValidation(firstDate,lastDate,Name){
    
    if(firstDate != '' && lastDate != '' && Name != '' ){
        return true
    }else {
        alert("Todos los campos son obligatorios")
    }

}

function dateValidation(firstDate,lastDate){ 
   
    if(firstDate < lastDate ){
            
        const diffTime = Math.abs(firstDate - lastDate);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));  
        return diffDays;
   
    }else{

        alert('La fecha de salida no puede ser mayor a la de entrada')
        return false
   
    }
   
}

function calcularViaje(){

    firstDate = new Date (document.getElementById("inputFechaentrada").value);
    lastDate = new Date (document.getElementById("inputFechasalida").value);
    nombre = document.getElementById("inputNombre").value;
    destino = document.getElementById("selectDestino").value;

    if (elementValidation(firstDate,lastDate,nombre) == true){

        let dias = dateValidation(firstDate,lastDate);
        if (dias != false ) {

            let costo = calcularCosto(destino, dias, firstDate);
            let resumen = generarResumen(nombre, destino, dias, costo);
            document.getElementById("divResultado").innerHTML = resumen;
            let viaje = {
                nombre: nombre,
                destino: destino,
                dias: dias,
                costo: costo
            };

            historial.push(viaje);
            mostrarViajes();
        }

    }

}


function calcularCosto (destino, dias, firstDate){
    let costoTotal = costo_base * dias;

    if(destino === "playa"){
        costoTotal += 50;
    }else if (destino === "volcan"){
        costoTotal += 30;
    }else{
        costoTotal += 20;
    }

    if(dias > 5){
        costoTotal *= 0.9;
    }

    let mes = parseInt(firstDate.getMonth() + 1);
    console.log(mes);
    if (mes === 11){
        costoTotal *= 1.3;
    }

    return costoTotal;
}

function generarResumen (nombre, destino, dias, costo){
    let fechaFormateadaI = new Date(firstDate).toLocaleDateString();
    let fechaFormateadaE = new Date(lastDate).toLocaleDateString();
    
        return `
        <h3>Resumen del viaje</h3>
        Nombre: ${nombre} <br>
        Destino: ${destino} <br>
        Dias: ${dias} <br>
        Fecha ingreso: ${fechaFormateadaI} <br>
        Fecha egreso: ${fechaFormateadaE} <br>
        Total: Q.${costo}<br>
    `
    
}

function mostrarViajes(){
    let lista = document.getElementById("listResume");
    lista.innerHTML = "";

    historial.forEach(viaje => {
        lista.innerHTML += `
            <li>
                <strong>${viaje.nombre}</strong> viaja a <b>${viaje.destino}</b> 
                por ${viaje.dias} días - Total: Q.${viaje.costo}
            </li>
        `;
    });
}