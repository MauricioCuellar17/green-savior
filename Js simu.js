// Variables globales
let seleccionInicio = null;
let seleccionActual = [];
let palabrasEncontradas = 0;
let tiempoRestante = 120;
let temporizador;
let puntuacionSebastian = 0;
let preguntaActual = 0;
let elementosSeleccionados = [];

// Datos para los juegos
const preguntasSebastian = [
    {
        pregunta: "¿Cuál de estas es una fuente de energía renovable?",
        opciones: ["Carbón", "Petróleo", "Energía solar", "Gas natural"],
        respuesta: 2
    },
    {
        pregunta: "¿Qué acción ayuda más a reducir la contaminación del aire?",
        opciones: ["Usar el coche todos los días", "Quemar basura", "Usar transporte público", "Usar productos desechables"],
        respuesta: 2
    },
    {
        pregunta: "¿Cuál es el principal gas de efecto invernadero?",
        opciones: ["Oxígeno", "Nitrógeno", "Dióxido de carbono", "Helio"],
        respuesta: 2
    },
    {
        pregunta: "¿Qué significa las 3R en ecología?",
        opciones: ["Reducir, Reutilizar, Reciclar", "Repetir, Rehacer, Revisar", "Regalar, Recoger, Rechazar", "Reunir, Reordenar, Reorganizar"],
        respuesta: 0
    },
    {
        pregunta: "¿Qué material tarda más en degradarse?",
        opciones: ["Papel", "Vidrio", "Madera", "Algodón"],
        respuesta: 1
    },
    {
        pregunta: "¿Qué es la deforestación?",
        opciones: ["Plantar árboles", "Talar bosques", "Cuidar animales", "Limpiar ríos"],
        respuesta: 1
    },
    {
        pregunta: "¿Qué producto es más ecológico?",
        opciones: ["Bolsa de plástico", "Botella desechable", "Vaso de papel", "Cantimplora reutilizable"],
        respuesta: 3
    },
    {
        pregunta: "¿Qué ayuda a conservar el agua?",
        opciones: ["Dejar el grifo abierto", "Duchas largas", "Reparar fugas", "Lavar el coche frecuentemente"],
        respuesta: 2
    }
];

const palabrasSopa = [
    "RECICLAJE", "ECOLOGIA", "BOSQUE", "AGUA", 
    "ENERGIA", "SOLAR", "VIENTO", "ARBOL"
];

const elementosCarlos = [
    { nombre: "🌱 Planta árboles", correcto: true },
    { nombre: "🚗 Usar coche diario", correcto: false },
    { nombre: "♻️ Reciclar papel", correcto: true },
    { nombre: "💡 Bombillas LED", correcto: true },
    { nombre: "🔥 Quemar basura", correcto: false },
    { nombre: "🚰 Cerrar el grifo", correcto: true },
    { nombre: "🛍️ Bolsas reutilizables", correcto: true },
    { nombre: "🏭 Fábrica contaminante", correcto: false },
    { nombre: "🚲 Andar en bicicleta", correcto: true },
    { nombre: "📱 Teléfono viejo en basura", correcto: false },
    { nombre: "🌞 Paneles solares", correcto: true },
    { nombre: "🗑️ Tirar pilas al contenedor", correcto: false }
];

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    // Event listeners para selección de personajes
    document.querySelectorAll('.personaje').forEach(personaje => {
        personaje.addEventListener('click', function() {
            const personajeSeleccionado = this.dataset.personaje;
            seleccionarPersonaje(personajeSeleccionado);
        });
    });

    // Event listener para volver a selección
    document.getElementById('volver-seleccion').addEventListener('click', volverASeleccion);

    // Event listeners para juegos específicos
    document.getElementById('reiniciar-sopa').addEventListener('click', iniciarJuegoMaria);
    document.getElementById('verificar-carlos').addEventListener('click', verificarCarlos);
});

// Función para seleccionar personaje
function seleccionarPersonaje(personaje) {
    // Ocultar todas las secciones
    document.querySelectorAll('section').forEach(seccion => {
        seccion.classList.add('oculto');
    });
    
    // Mostrar botón volver
    document.getElementById('volver-seleccion').style.display = 'block';
    
    // Mostrar juego correspondiente
    switch(personaje) {
        case 'sebastian':
            iniciarJuegoSebastian();
            break;
        case 'maria':
            iniciarJuegoMaria();
            break;
        case 'carlos':
            iniciarJuegoCarlos();
            break;
    }
}

// Función para volver a selección de personajes
function volverASeleccion() {
    // Ocultar todos los juegos
    document.querySelectorAll('section').forEach(seccion => {
        seccion.classList.add('oculto');
    });
    
    // Mostrar selección de personajes
    document.getElementById('seleccion-personajes').classList.remove('oculto');
    
    // Ocultar botón volver
    document.getElementById('volver-seleccion').style.display = 'none';
    
    // Detener temporizadores si están activos
    if (temporizador) {
        clearInterval(temporizador);
    }
}

// JUEGO DE SEBASTIÁN - Preguntas y Respuestas
function iniciarJuegoSebastian() {
    document.getElementById('juego-sebastian').classList.remove('oculto');
    puntuacionSebastian = 0;
    preguntaActual = 0;
    
    document.getElementById('puntuacion').textContent = puntuacionSebastian;
    document.getElementById('num-pregunta').textContent = preguntaActual + 1;
    
    cargarPregunta();
}

function cargarPregunta() {
    const pregunta = preguntasSebastian[preguntaActual];
    const opcionesContainer = document.getElementById('opciones-container');
    const preguntaTexto = document.getElementById('pregunta-texto');
    const feedback = document.getElementById('feedback');
    
    // Limpiar feedback
    feedback.className = 'feedback';
    feedback.style.display = 'none';
    
    // Mostrar pregunta
    preguntaTexto.textContent = pregunta.pregunta;
    
    // Limpiar opciones anteriores
    opcionesContainer.innerHTML = '';
    
    // Crear opciones
    pregunta.opciones.forEach((opcion, index) => {
        const divOpcion = document.createElement('div');
        divOpcion.className = 'opcion';
        divOpcion.textContent = opcion;
        divOpcion.dataset.indice = index;
        
        divOpcion.addEventListener('click', function() {
            verificarRespuestaSebastian(parseInt(this.dataset.indice));
        });
        
        opcionesContainer.appendChild(divOpcion);
    });
}

function verificarRespuestaSebastian(respuestaSeleccionada) {
    const pregunta = preguntasSebastian[preguntaActual];
    const opciones = document.querySelectorAll('.opcion');
    const feedback = document.getElementById('feedback');
    
    // Deshabilitar todas las opciones
    opciones.forEach(opcion => {
        opcion.style.pointerEvents = 'none';
    });
    
    if (respuestaSeleccionada === pregunta.respuesta) {
        // Respuesta correcta
        opciones[respuestaSeleccionada].classList.add('correcta');
        feedback.textContent = '¡Correcto! ' + obtenerExplicacion(preguntaActual);
        feedback.className = 'feedback correcto';
        puntuacionSebastian++;
        document.getElementById('puntuacion').textContent = puntuacionSebastian;
    } else {
        // Respuesta incorrecta
        opciones[respuestaSeleccionada].classList.add('incorrecta');
        opciones[pregunta.respuesta].classList.add('correcta');
        feedback.textContent = 'Incorrecto. ' + obtenerExplicacion(preguntaActual);
        feedback.className = 'feedback incorrecto';
    }
    
    feedback.style.display = 'block';
    
    // Pasar a siguiente pregunta después de un tiempo
    setTimeout(() => {
        preguntaActual++;
        
        if (preguntaActual < preguntasSebastian.length) {
            document.getElementById('num-pregunta').textContent = preguntaActual + 1;
            cargarPregunta();
        } else {
            // Juego terminado
            mostrarResultadoSebastian();
        }
    }, 3000);
}

function obtenerExplicacion(indicePregunta) {
    const explicaciones = [
        "La energía solar es renovable y no contamina.",
        "El transporte público reduce la cantidad de vehículos en circulación.",
        "El CO₂ es el principal responsable del calentamiento global.",
        "Las 3R son fundamentales para la conservación del medio ambiente.",
        "El vidrio puede tardar hasta 4000 años en degradarse.",
        "La deforestación destruye hábitats naturales y aumenta el CO₂.",
        "Los productos reutilizables generan menos residuos.",
        "Reparar fugas evita el desperdicio de agua potable."
    ];
    return explicaciones[indicePregunta];
}

function mostrarResultadoSebastian() {
    const juegoContainer = document.querySelector('#juego-sebastian .juego-container');
    juegoContainer.innerHTML = `
        <div class="texto-centrado">
            <h2>¡Juego Terminado!</h2>
            <p>Obtuviste ${puntuacionSebastian} de ${preguntasSebastian.length} puntos</p>
            <p>${puntuacionSebastian >= 6 ? '¡Excelente! Eres un experto en ecología.' : 'Puedes mejorar, sigue aprendiendo sobre el medio ambiente.'}</p>
            <button class="btn" onclick="iniciarJuegoSebastian()">Jugar Nuevamente</button>
        </div>
    `;
}

// JUEGO DE MARÍA - Sopa de Letras
function iniciarJuegoMaria() {
    document.getElementById('juego-maria').classList.remove('oculto');
    
    // Reiniciar variables
    palabrasEncontradas = 0;
    tiempoRestante = 120;
    document.getElementById('palabras-encontradas').textContent = palabrasEncontradas;
    document.getElementById('tiempo-restante').textContent = tiempoRestante;
    
    // Detener temporizador anterior si existe
    if (temporizador) {
        clearInterval(temporizador);
    }
    
    generarSopaLetras();
    iniciarTemporizador();
}

function generarSopaLetras() {
    const sopaContainer = document.getElementById('sopa-letras');
    sopaContainer.innerHTML = '';
    
    // Tamaño de la sopa de letras
    const tamaño = 12;
    const matriz = Array(tamaño).fill().map(() => Array(tamaño).fill(''));
    
    // Función para colocar palabras
    function colocarPalabra(palabra) {
        let colocada = false;
        let intentos = 0;
        
        while (!colocada && intentos < 100) {
            const direccion = Math.random() > 0.5 ? 'horizontal' : 'vertical';
            let fila, columna;
            
            if (direccion === 'horizontal') {
                fila = Math.floor(Math.random() * tamaño);
                columna = Math.floor(Math.random() * (tamaño - palabra.length));
            } else {
                fila = Math.floor(Math.random() * (tamaño - palabra.length));
                columna = Math.floor(Math.random() * tamaño);
            }
            
            // Verificar si la posición es válida
            let puedeColocar = true;
            for (let i = 0; i < palabra.length; i++) {
                const f = direccion === 'horizontal' ? fila : fila + i;
                const c = direccion === 'horizontal' ? columna + i : columna;
                
                if (matriz[f][c] !== '' && matriz[f][c] !== palabra[i]) {
                    puedeColocar = false;
                    break;
                }
            }
            
            if (puedeColocar) {
                // Colocar la palabra
                for (let i = 0; i < palabra.length; i++) {
                    const f = direccion === 'horizontal' ? fila : fila + i;
                    const c = direccion === 'horizontal' ? columna + i : columna;
                    matriz[f][c] = palabra[i];
                }
                colocada = true;
            }
            intentos++;
        }
        return colocada;
    }
    
    // Colocar todas las palabras
    const palabrasColocadas = [];
    palabrasSopa.forEach(palabra => {
        if (colocarPalabra(palabra)) {
            palabrasColocadas.push(palabra);
        }
    });
    
    // Llenar espacios vacíos con letras aleatorias
    const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let i = 0; i < tamaño; i++) {
        for (let j = 0; j < tamaño; j++) {
            if (matriz[i][j] === '') {
                matriz[i][j] = letras[Math.floor(Math.random() * letras.length)];
            }
        }
    }
    
    // Crear la visualización en el DOM
    for (let i = 0; i < tamaño; i++) {
        for (let j = 0; j < tamaño; j++) {
            const celda = document.createElement('div');
            celda.className = 'celda';
            celda.textContent = matriz[i][j];
            celda.dataset.fila = i;
            celda.dataset.columna = j;
            
            // Eventos de selección
            celda.addEventListener('mousedown', manejarInicioSeleccion);
            celda.addEventListener('mouseenter', manejarArrastre);
            celda.addEventListener('mouseup', manejarFinSeleccion);
            
            // Para dispositivos táctiles
            celda.addEventListener('touchstart', manejarInicioSeleccion);
            celda.addEventListener('touchmove', manejarArrastreTouch);
            celda.addEventListener('touchend', manejarFinSeleccion);
            
            sopaContainer.appendChild(celda);
        }
    }
    
    // Guardar la matriz para verificación
    sopaContainer.matriz = matriz;
    
    // Lista de palabras
    const palabrasContainer = document.getElementById('palabras-lista');
    palabrasContainer.innerHTML = '';
    
    palabrasSopa.forEach(palabra => {
        const divPalabra = document.createElement('div');
        divPalabra.className = 'palabra';
        divPalabra.textContent = palabra;
        divPalabra.id = `palabra-${palabra}`;
        palabrasContainer.appendChild(divPalabra);
    });
}

// Manejo de selección
function manejarInicioSeleccion(e) {
    e.preventDefault();
    const celda = e.target;
    if (!celda.classList.contains('celda')) return;
    
    const fila = parseInt(celda.dataset.fila);
    const columna = parseInt(celda.dataset.columna);
    
    seleccionInicio = { fila, columna };
    seleccionActual = [{ fila, columna }];
    actualizarSeleccionVisual();
}

function manejarArrastre(e) {
    if (!seleccionInicio) return;
    
    const celda = e.target;
    if (!celda.classList.contains('celda')) return;
    
    const fila = parseInt(celda.dataset.fila);
    const columna = parseInt(celda.dataset.columna);
    
    seleccionActual = calcularSeleccion(seleccionInicio.fila, seleccionInicio.columna, fila, columna);
    actualizarSeleccionVisual();
}

function manejarArrastreTouch(e) {
    if (!seleccionInicio) return;
    e.preventDefault();
    
    const touch = e.touches[0];
    const elemento = document.elementFromPoint(touch.clientX, touch.clientY);
    if (elemento && elemento.classList.contains('celda')) {
        const fila = parseInt(elemento.dataset.fila);
        const columna = parseInt(elemento.dataset.columna);
        
        seleccionActual = calcularSeleccion(seleccionInicio.fila, seleccionInicio.columna, fila, columna);
        actualizarSeleccionVisual();
    }
}

function manejarFinSeleccion() {
    if (!seleccionInicio || seleccionActual.length === 0) return;
    
    verificarPalabra();
    seleccionInicio = null;
    seleccionActual = [];
}

// Cálculo de selección
function calcularSeleccion(filaInicio, columnaInicio, filaFin, columnaFin) {
    const seleccion = [];
    
    // Solo permitir direcciones rectas (horizontal o vertical)
    const diffFila = filaFin - filaInicio;
    const diffColumna = columnaFin - columnaInicio;
    
    // Determinar dirección principal
    if (Math.abs(diffFila) <= Math.abs(diffColumna)) {
        // Horizontal
        const inicio = Math.min(columnaInicio, columnaFin);
        const fin = Math.max(columnaInicio, columnaFin);
        for (let c = inicio; c <= fin; c++) {
            seleccion.push({ fila: filaInicio, columna: c });
        }
    } else {
        // Vertical
        const inicio = Math.min(filaInicio, filaFin);
        const fin = Math.max(filaInicio, filaFin);
        for (let f = inicio; f <= fin; f++) {
            seleccion.push({ fila: f, columna: columnaInicio });
        }
    }
    
    return seleccion;
}

function actualizarSeleccionVisual() {
    // Limpiar selección anterior
    document.querySelectorAll('.celda.seleccionada').forEach(celda => {
        celda.classList.remove('seleccionada');
    });
    
    // Aplicar nueva selección
    seleccionActual.forEach(pos => {
        const celda = document.querySelector(`.celda[data-fila="${pos.fila}"][data-columna="${pos.columna}"]`);
        if (celda) {
            celda.classList.add('seleccionada');
        }
    });
}

// Verificación de palabras
function verificarPalabra() {
    const sopaContainer = document.getElementById('sopa-letras');
    
    // Obtener la palabra seleccionada
    let palabraSeleccionada = '';
    const posicionesOrdenadas = [...seleccionActual].sort((a, b) => {
        if (a.fila !== b.fila) return a.fila - b.fila;
        return a.columna - b.columna;
    });
    
    posicionesOrdenadas.forEach(pos => {
        const celda = document.querySelector(`.celda[data-fila="${pos.fila}"][data-columna="${pos.columna}"]`);
        if (celda) {
            palabraSeleccionada += celda.textContent;
        }
    });
    
    // Verificar en ambas direcciones
    const palabraInvertida = palabraSeleccionada.split('').reverse().join('');
    
    // Buscar coincidencia con las palabras objetivo
    let palabraEncontrada = null;
    
    for (let palabra of palabrasSopa) {
        if (palabra === palabraSeleccionada || palabra === palabraInvertida) {
            palabraEncontrada = palabra;
            break;
        }
    }
    
    if (palabraEncontrada) {
        // Verificar si ya fue encontrada
        const palabraElemento = document.getElementById(`palabra-${palabraEncontrada}`);
        if (palabraElemento && palabraElemento.classList.contains('encontrada')) {
            mostrarMensajeTemporal('¡Ya encontraste esta palabra!', 'info');
            return;
        }
        
        // Marcar como encontrada
        palabrasEncontradas++;
        document.getElementById('palabras-encontradas').textContent = palabrasEncontradas;
        
        // Marcar celdas como correctas
        seleccionActual.forEach(pos => {
            const celda = document.querySelector(`.celda[data-fila="${pos.fila}"][data-columna="${pos.columna}"]`);
            if (celda) {
                celda.classList.add('correcta');
                celda.classList.remove('seleccionada');
            }
        });
        
        // Tachar palabra en la lista
        if (palabraElemento) {
            palabraElemento.classList.add('encontrada');
        }
        
        mostrarMensajeTemporal(`¡Encontraste: ${palabraEncontrada}!`, 'exito');
        
        // Verificar si ganó
        if (palabrasEncontradas === palabrasSopa.length) {
            clearInterval(temporizador);
            setTimeout(() => {
                mostrarResultadoMaria();
            }, 1500);
        }
    } else {
        // Palabra incorrecta
        mostrarMensajeTemporal('Palabra no encontrada', 'error');
        seleccionActual.forEach(pos => {
            const celda = document.querySelector(`.celda[data-fila="${pos.fila}"][data-columna="${pos.columna}"]`);
            if (celda) {
                celda.classList.add('incorrecta');
                setTimeout(() => {
                    celda.classList.remove('incorrecta');
                    celda.classList.remove('seleccionada');
                }, 1000);
            }
        });
    }
}

function iniciarTemporizador() {
    temporizador = setInterval(() => {
        tiempoRestante--;
        document.getElementById('tiempo-restante').textContent = tiempoRestante;
        
        if (tiempoRestante <= 0) {
            clearInterval(temporizador);
            mostrarResultadoMaria();
        }
    }, 1000);
}

function mostrarResultadoMaria() {
    const juegoContainer = document.querySelector('#juego-maria .juego-container');
    const mensaje = palabrasEncontradas === palabrasSopa.length ? 
        '¡Felicidades! Encontraste todas las palabras.' : 
        `Encontraste ${palabrasEncontradas} de ${palabrasSopa.length} palabras.`;
    
    juegoContainer.innerHTML = `
        <div class="texto-centrado">
            <h2>¡Tiempo Agotado!</h2>
            <p>${mensaje}</p>
            <button class="btn" onclick="iniciarJuegoMaria()">Jugar Nuevamente</button>
        </div>
    `;
}

// JUEGO DE CARLOS - Clasificación
function iniciarJuegoCarlos() {
    document.getElementById('juego-carlos').classList.remove('oculto');
    elementosSeleccionados = [];
    document.getElementById('puntuacion-carlos').textContent = '0';
    
    const elementosGrid = document.getElementById('elementos-grid');
    elementosGrid.innerHTML = '';
    
    // Mezclar elementos
    const elementosMezclados = [...elementosCarlos].sort(() => Math.random() - 0.5);
    
    // Crear elementos en la cuadrícula
    elementosMezclados.forEach((elemento, index) => {
        const divElemento = document.createElement('div');
        divElemento.className = 'elemento';
        divElemento.textContent = elemento.nombre;
        divElemento.dataset.indice = index;
        divElemento.dataset.correcto = elemento.correcto;
        
        divElemento.addEventListener('click', function() {
            const indice = parseInt(this.dataset.indice);
            
            if (this.classList.contains('seleccionado')) {
                this.classList.remove('seleccionado');
                elementosSeleccionados = elementosSeleccionados.filter(i => i !== indice);
            } else {
                this.classList.add('seleccionado');
                elementosSeleccionados.push(indice);
            }
        });
        
        elementosGrid.appendChild(divElemento);
    });
}

function verificarCarlos() {
    let aciertos = 0;
    const elementos = document.querySelectorAll('.elemento');
    
    elementos.forEach(elemento => {
        const indice = parseInt(elemento.dataset.indice);
        const esCorrecto = elemento.dataset.correcto === 'true';
        const fueSeleccionado = elementosSeleccionados.includes(indice);
        
        if (fueSeleccionado && esCorrecto) {
            // Seleccionó correctamente un elemento bueno
            elemento.classList.add('correcto');
            aciertos++;
        } else if (fueSeleccionado && !esCorrecto) {
            // Seleccionó incorrectamente un elemento malo
            elemento.classList.add('incorrecto');
        } else if (!fueSeleccionado && esCorrecto) {
            // No seleccionó un elemento bueno que debía seleccionar
            elemento.classList.add('incorrecto');
        }
        
        // Deshabilitar clics
        elemento.style.pointerEvents = 'none';
    });
    
    document.getElementById('puntuacion-carlos').textContent = aciertos;
    
    // Mostrar mensaje de resultado
    const mensaje = aciertos >= 6 ? 
        '¡Excelente! Sabes identificar acciones ecológicas.' : 
        'Puedes mejorar. Sigue aprendiendo sobre acciones ambientales.';
    
    mostrarMensajeTemporal(`Obtuviste ${aciertos} de 8 puntos. ${mensaje}`, 
                          aciertos >= 6 ? 'exito' : 'info');
}

// Función auxiliar para mensajes
function mostrarMensajeTemporal(mensaje, tipo) {
    const mensajeDiv = document.createElement('div');
    mensajeDiv.className = `mensaje-temporal mensaje-${tipo}`;
    mensajeDiv.textContent = mensaje;
    
    document.body.appendChild(mensajeDiv);
    
    setTimeout(() => {
        mensajeDiv.remove();
    }, 3000);
}
// Función para volver a la página web principal
function configurarBotonVolver() {
    const botonVolverWeb = document.getElementById('volver-web');
    
    botonVolverWeb.addEventListener('click', function() {
        // Opción 1: Volver a la página anterior
        window.history.back();
        
        // Opción 2: Redirigir a una página específica (cambia la URL)
        // window.location.href = 'index.html';
        
        // Opción 3: Redirigir al inicio del sitio
        // window.location.href = '/';
    });
}

// Llamar la función cuando se cargue la página
document.addEventListener('DOMContentLoaded', function() {
    configurarBotonVolver();
    
    // El resto de tu código de inicialización...
    document.querySelectorAll('.personaje').forEach(personaje => {
        personaje.addEventListener('click', function() {
            const personajeSeleccionado = this.dataset.personaje;
            seleccionarPersonaje(personajeSeleccionado);
        });
    });

    document.getElementById('volver-seleccion').addEventListener('click', volverASeleccion);
    document.getElementById('reiniciar-sopa').addEventListener('click', iniciarJuegoMaria);
    document.getElementById('verificar-carlos').addEventListener('click', verificarCarlos);
});