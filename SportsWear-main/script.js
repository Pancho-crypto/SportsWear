// ==========================
// SUPABASE
// ==========================

const supabaseUrl = "https://gfzhqobnljidvldpdabg.supabase.co";

const supabaseKey = "sb_publishable_3LyMa5XcfPMkaDq7bxfmHQ_wps1J32T";

// IMPORTANTE:
// usamos "db"
// NO "supabase"

const db = window.supabase.createClient(
    supabaseUrl,
    supabaseKey
);

// ==========================
// CARRUSEL
// ==========================

let index = 0;

const slides = document.querySelectorAll('.carousel img');

function showSlide() {

    slides.forEach(slide => {
        slide.classList.remove('active');
    });

    slides[index].classList.add('active');
}

setInterval(() => {

    index = (index + 1) % slides.length;

    showSlide();

}, 3000);

// ==========================
// CARRITO
// ==========================

let carrito = [];

function agregarCarrito(nombre, precio) {

    carrito.push({
        nombre,
        precio
    });

    actualizarCarrito();
}

function actualizarCarrito() {

    const lista = document.getElementById("lista-carrito");

    const total = document.getElementById("total");

    const contador = document.getElementById("contador");

    lista.innerHTML = "";

    let suma = 0;

    carrito.forEach((item, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            ${item.nombre} - $${item.precio}
            <button onclick="eliminarItem(${index})">
                X
            </button>
        `;

        lista.appendChild(li);

        suma += item.precio;
    });

    total.textContent = suma;

    contador.textContent = carrito.length;
}

function eliminarItem(index) {

    carrito.splice(index, 1);

    actualizarCarrito();
}

function vaciarCarrito() {

    carrito = [];

    actualizarCarrito();
}

function toggleCarrito() {

    document
        .getElementById("carrito")
        .classList
        .toggle("active");
}

// ==========================
// GUARDAR PEDIDO
// ==========================

async function guardarPedido() {

    let total = carrito.reduce((acc, item) => {
        return acc + item.precio;
    }, 0);

    const { data, error } = await db
        .from('pedido')
        .insert([
            {
                estado: 'Pendiente',
                total: total
            }
        ]);

    if (error) {

        console.log(error);

        alert("Error al guardar pedido");

    } else {

        console.log(data);

        alert("Pedido guardado");

        vaciarCarrito();
    }
}