function actualizarReloj() {
    const tiempo = new Date();

    let horas = tiempo.getHours();
    let minutos = tiempo.getMinutes();
    let segundos = tiempo.getSeconds();
    let ampm = "AM";

    if (horas >= 12) {
        ampm = "PM";
        if (horas > 12) horas -= 12;
    }

    if (horas === 0) horas = 12;

    // Agrega ceros delante de números menores a 10
    horas = horas < 10 ? "0" + horas : horas;
    minutos = minutos < 10 ? "0" + minutos : minutos;
    segundos = segundos < 10 ? "0" + segundos : segundos;

    // Actualiza los elementos HTML
    document.getElementById("horas").textContent = horas;
    document.getElementById("minutos").textContent = minutos;
    document.getElementById("segundos").textContent = segundos;
    document.getElementById("ampm").textContent = ampm;
}

// Llama a la función cada segundo
setInterval(actualizarReloj, 1000);

// Llama una vez al cargar la página
actualizarReloj();
