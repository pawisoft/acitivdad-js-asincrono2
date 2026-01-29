//PARTE A:
function conectarAlServidor() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Conexión establecida con el servidor Proxy...");
        }, 2000);
    });
}
//probabilidades de que falle
//20%
function bypasearFirewall() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let fallo = Math.random() < 0.2; 
            if (fallo) {
                reject("ERROR: Firewall detectó la intrusión. IP Bloqueada.");
            } else {
                resolve("Firewall vulnerado. Acceso a puertos logrado.");
            }
        }, 3000);
    });
}
//30% 
function inyectarPayload() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let fallo = Math.random() < 0.3; 
            if (fallo) {
                reject("ERROR: Antivirus detectó el Payload.");
            } else {
                resolve("Payload inyectado. Obteniendo privilegios de Admin...");
            }
        }, 2000);
    });
}

//40%
function descargarActivos() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let fallo = Math.random() < 0.4;  
            if (fallo) {
                reject("ERROR: Conexión interrumpida durante la descarga.");
            } else {
                resolve("¡ÉXITO! Datos confidenciales descargados.");
            }
        }, 4000);
    });
}

//PARTE B:
// Capturar elementos del DOM
const btnHack = document.getElementById("btnHack");
const logList = document.getElementById("logList");
const overlay = document.getElementById("overlay");

// función para agregar logs a la lista sin orden
function agregarLog(mensaje, esError = false) {
    const li = document.createElement("li");
    li.textContent = mensaje;
    if (esError) li.classList.add("log-error");
    logList.appendChild(li);
}

// EventListener del botón
btnHack.addEventListener("click", () => {
    // Limpia la consola
    logList.innerHTML = "";

    // overlay visible
    overlay.classList.remove("d-none");
    overlay.classList.add("d-flex");

    // el flujo de promesas
    conectarAlServidor()
        .then(msg => {
            agregarLog(msg);
            return bypasearFirewall();
        })
        .then(msg => {
            agregarLog(msg);
            return inyectarPayload();
        })
        .then(msg => {
            agregarLog(msg);
            return descargarActivos();
        })
        .then(msg => {
            agregarLog(msg);
        })
        .catch(err => {
            agregarLog(err, true);
        })
        .finally(() => {
            // overlay oculto
            overlay.classList.remove("d-flex");
            overlay.classList.add("d-none");
        });
});