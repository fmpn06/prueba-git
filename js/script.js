// JavaScript del Hotel Brisa del Sur
// Como el mismo archivo se carga en todas las paginas, compruebo
// primero si existe cada elemento antes de usarlo.


// ===== 1. Calculadora de precios (habitaciones.html) =====

// precios por noche: [temporada baja, temporada alta]
var precios = {
    individual: [55, 80],
    doble: [75, 110],
    suite: [130, 190]
};

var btnCalcular = document.getElementById("btnCalcular");

if (btnCalcular) {
    btnCalcular.addEventListener("click", function () {
        var tipo = document.getElementById("tipo").value;
        var temporada = document.getElementById("temporada").value;
        var noches = parseInt(document.getElementById("noches").value);

        if (isNaN(noches) || noches < 1) {
            alert("Pon un número de noches válido");
            return;
        }

        var precioNoche;
        if (temporada == "baja") {
            precioNoche = precios[tipo][0];
        } else {
            precioNoche = precios[tipo][1];
        }

        var total = precioNoche * noches;
        var texto = "Total: " + total + " € (" + noches + " noches x " + precioNoche + " €)";

        // regalo de la cena si son mas de 7 noches
        if (noches > 7) {
            texto = texto + " + ¡cena gratis!";
        }

        document.getElementById("resultado").textContent = texto;
    });
}


// ===== 2. Formulario de reserva (contacto.html) =====

var formReserva = document.getElementById("formReserva");

if (formReserva) {
    formReserva.addEventListener("submit", function (evento) {
        // evito que se recargue la pagina
        evento.preventDefault();

        var entrada = document.getElementById("entrada").value;
        var salida = document.getElementById("salida").value;

        // las fechas vienen como "2026-07-15" asi que se pueden comparar directamente
        if (salida <= entrada) {
            alert("La fecha de salida tiene que ser posterior a la de entrada");
            return;
        }

        var nombre = document.getElementById("nombre").value;
        alert("Gracias " + nombre + ", hemos recibido tu solicitud de reserva. Te escribiremos pronto.");
        formReserva.reset();
    });
}


// ===== 3. Visor de fotos (galeria.html) =====

var visor = document.getElementById("visor");

if (visor) {
    var fotos = document.querySelectorAll(".fotos img");
    var fotoGrande = document.getElementById("fotoGrande");

    // a cada foto le pongo un evento click
    for (var i = 0; i < fotos.length; i++) {
        fotos[i].addEventListener("click", function () {
            fotoGrande.src = this.src;
            fotoGrande.alt = this.alt;
            visor.style.display = "block";
        });
    }

    // cerrar el visor al pinchar en la X o en el fondo
    visor.addEventListener("click", function () {
        visor.style.display = "none";
    });
}
