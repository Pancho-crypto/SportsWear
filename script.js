<script>
    let carrito = [];

    function agregarCarrito(nombre, precio) {
        carrito.push({ nombre, precio });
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
    <button onclick="eliminarItem(${index})">X</button>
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
        document.getElementById("carrito").classList.toggle("active");
}
</script>