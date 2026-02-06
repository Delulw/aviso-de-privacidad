 function cerrarAviso() {
        const aviso = document.getElementById("privacy");
        aviso.classList.add("cerrar");

        setTimeout(() => {
            aviso.style.display = "none";
        }, 400); 
}

function togglePrivacy(event) { 
    const text = document.getElementById("privacyText");
    const btn = event.target; 

    text.classList.toggle("expanded");
    
    // Cambiamos el texto del botón
    if (text.classList.contains("expanded")) {
        btn.textContent = "Ver menos";
    } else {
        btn.textContent = "Ver más";
        // Volver al inicio del texto cuando se contrae
        text.scrollTop = 0;
    }
}

function cerrarAviso() {
    document.getElementById("privacy").style.display = "none";
}