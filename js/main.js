const juegos = {
    kof: {
        titulo: "King of Fighters",
        imagen: "img/king.jpg",
        descripcion: "King of Fighters es una saga de videojuegos de lucha desarrollada por SNK. Los jugadores eligen equipos de tres personajes y se enfrentan en combates de alta velocidad llenos de combos y habilidades especiales. Con una historia que entrelaza torneos de lucha, poderes sobrenaturales y rivalidades épicas, KOF es uno de los juegos de pelea más icónicos de todos los tiempos.",
        genero: "Pelea",
        anio: "1994 - Presente"
    },
    re2: {
        titulo: "Resident Evil 2",
        imagen: "img/re.jpg",
        descripcion: "Resident Evil 2 es un juego de terror y supervivencia desarrollado por Capcom. Ambientado en Raccoon City, sigue a Leon S. Kennedy y Claire Redfield mientras intentan escapar de una ciudad plagada de zombis y monstruos letales. La versión remake del 2019 reinventó la experiencia con gráficos modernos, manteniendo la tensión y el horror que hicieron legendario al original.",
        genero: "Terror / Supervivencia",
        anio: "1998 / Remake 2019"
    },
    pokemon: {
        titulo: "Pokémon Leyendas ZA",
        imagen: "img/poke.jpg",
        descripcion: "Pokémon Leyendas: Z-A es la última entrega de la saga Pokémon, ambientada en Lumiose City, la ciudad más vibrante del mundo Pokémon. El juego gira en torno a un ambicioso proyecto de reurbanización urbana mientras los jugadores exploran, capturan y batallan Pokémon en un entorno semiabiero lleno de misterios y megaevoluciones.",
        genero: "RPG / Aventura",
        anio: "2025"
    },
    kirby: {
        titulo: "Kirby",
        imagen: "img/kir.jpg",
        descripcion: "Kirby es la adorable estrella rosada de Nintendo que habita en el planeta Pop Star. Con su habilidad única de inhalar enemigos y copiar sus poderes, Kirby recorre mundos coloridos y llenos de secretos para proteger su hogar. La saga es conocida por su jugabilidad accesible, su encanto visual y sus épicas batallas finales que esconden una profundidad sorprendente.",
        genero: "Plataformas / Acción",
        anio: "1992 - Presente"
    }
};

function mostrarInfo(id) {
    const juego = juegos[id];
    const box = document.getElementById("descripcion-box");

    document.getElementById("desc-img").src = juego.imagen;
    document.getElementById("desc-img").alt = juego.titulo;
    document.getElementById("desc-titulo").textContent = juego.titulo;
    document.getElementById("desc-texto").textContent = juego.descripcion;
    document.getElementById("desc-genero").textContent = "🎮 " + juego.genero;
    document.getElementById("desc-anio").textContent = "📅 " + juego.anio;

    box.classList.add("visible");
    box.scrollIntoView({ behavior: "smooth", block: "start" });
}

function cerrarInfo() {
    const box = document.getElementById("descripcion-box");
    box.classList.remove("visible");
}