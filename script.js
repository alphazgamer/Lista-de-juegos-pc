// Lista de juegos exclusivos de PC (datos iniciales)
let juegos = [
    {
        id: "half-life",
        nombre: "Half-Life 2",
        anio: 2004,
        genero: "FPS / Ciencia ficción",
        descripcion: "Revolucionó los juegos de disparos con su física y narrativa."
    },
    {
        id: "counter-strike",
        nombre: "Counter-Strike 1.6",
        anio: 2003,
        genero: "FPS táctico",
        descripcion: "El shooter competitivo que nació como mod de Half-Life."
    },
    {
        id: "age-of-empires",
        nombre: "Age of Empires II",
        anio: 1999,
        genero: "RTS (Estrategia)",
        descripcion: "Clásico eterno de la estrategia en tiempo real."
    },
    {
        id: "wow",
        nombre: "World of Warcraft",
        anio: 2004,
        genero: "MMORPG",
        descripcion: "Definió el género MMO para siempre, solo en PC."
    },
    {
        id: "sims",
        nombre: "The Sims",
        anio: 2000,
        genero: "Simulación de vida",
        descripcion: "Millones de horas jugadas creando casas y vidas."
    }
];

// Función para generar un ID único (para juegos nuevos)
function generarId(nombre) {
    return nombre.toLowerCase().replace(/[^a-z0-9]/g, '-');
}

// Función para mostrar todos los juegos en el HTML
function mostrarJuegos() {
    const contenedor = document.getElementById('contenedor-juegos');
    
    if (!contenedor) return;
    
    // Si no hay juegos, mostrar mensaje
    if (juegos.length === 0) {
        contenedor.innerHTML = '<p style="text-align:center; grid-column:1/-1;">🎮 No hay juegos agregados. ¡Agrega uno arriba!</p>';
        return;
    }
    
    // Generar el HTML de cada juego
    let html = '';
    for (let i = 0; i < juegos.length; i++) {
        const juego = juegos[i];
        html += `
            <div class="juego-card">
                <h3>🎮 ${juego.nombre}</h3>
                <img src="https://placehold.co/300x150/2c3e50/white?text=${encodeURIComponent(juego.nombre)}" alt="${juego.nombre}">
                <p><strong>📅 Año:</strong> ${juego.anio}</p>
                <p><strong>🎯 Género:</strong> ${juego.genero}</p>
                <p><strong>📝 Descripción:</strong> ${juego.descripcion}</p>
                <button class="btn-eliminar" data-id="${juego.id}">❌ Eliminar juego</button>
            </div>
        `;
    }
    
    contenedor.innerHTML = html;
    
    // Después de mostrar los juegos, agregar eventos a los botones eliminar
    const botonesEliminar = document.querySelectorAll('.btn-eliminar');
    for (let i = 0; i < botonesEliminar.length; i++) {
        botonesEliminar[i].addEventListener('click', function(e) {
            const id = this.getAttribute('data-id');
            eliminarJuego(id);
        });
    }
}

// Función para eliminar un juego
function eliminarJuego(id) {
    // Buscar el índice del juego con ese ID
    let indice = -1;
    for (let i = 0; i < juegos.length; i++) {
        if (juegos[i].id === id) {
            indice = i;
            break;
        }
    }
    
    // Si lo encontró, lo elimina
    if (indice !== -1) {
        juegos.splice(indice, 1);
        mostrarJuegos(); // Volver a mostrar la lista actualizada
    }
}

// Función para agregar un nuevo juego
function agregarJuego(evento) {
    evento.preventDefault(); // Evita que la página se recargue
    
    // Obtener los valores del formulario
    const nombreInput = document.getElementById('nombre');
    const anioInput = document.getElementById('anio');
    const generoInput = document.getElementById('genero');
    const descripcionInput = document.getElementById('descripcion');
    
    const nombre = nombreInput.value.trim();
    const anio = anioInput.value.trim();
    const genero = generoInput.value.trim();
    const descripcion = descripcionInput.value.trim();
    
    // Validar que todos los campos estén llenos
    if (nombre === '' || anio === '' || genero === '' || descripcion === '') {
        alert('⚠️ Por favor completa todos los campos');
        return;
    }
    
    // Validar que el año sea un número válido
    const anioNumero = parseInt(anio);
    if (isNaN(anioNumero) || anioNumero < 1980 || anioNumero > 2026) {
        alert('⚠️ Año inválido. Debe ser entre 1980 y 2026');
        return;
    }
    
    // Crear el nuevo juego
    const nuevoJuego = {
        id: generarId(nombre) + '-' + Date.now(), // ID único
        nombre: nombre,
        anio: anioNumero,
        genero: genero,
        descripcion: descripcion
    };
    
    // Agregar a la lista
    juegos.push(nuevoJuego);
    
    // Limpiar el formulario
    nombreInput.value = '';
    anioInput.value = '';
    generoInput.value = '';
    descripcionInput.value = '';
    
    // Actualizar la pantalla
    mostrarJuegos();
    
    // Mensaje de éxito
    alert(`✅ ¡"${nombre}" ha sido agregado a la lista de exclusivos de PC!`);
}

// --- CONFIGURAR EVENTOS CUANDO LA PÁGINA CARGA ---
// Esto se ejecuta automáticamente cuando el HTML termina de cargar

// 1. Mostrar los juegos iniciales
mostrarJuegos();

// 2. Configurar el formulario para agregar juegos
const formulario = document.getElementById('form-juego');
if (formulario) {
    formulario.addEventListener('submit', agregarJuego);
}