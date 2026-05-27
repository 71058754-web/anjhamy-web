// 1. Simulación de Datos (JSON interno)
const productos = [
    { id: 1, nombre: "Teclado Mecánico RGB", precio: 89.99, categoria: "Periféricos", img: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500&q=80" },
    { id: 2, nombre: "Ratón Gamer Inalámbrico", precio: 49.99, categoria: "Periféricos", img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80" },
    { id: 3, nombre: "Monitor 27\" 144Hz", precio: 249.99, categoria: "Pantallas", img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80" }
];

// Estado de la Aplicación
let carrito = [];

// 2. Selectores del DOM
const contenedorProductos = document.getElementById('contenedor-productos');
const contadorCarrito = document.getElementById('contador-carrito');
const btnCarrito = document.getElementById('btn-carrito');
const modalCarrito = document.getElementById('modal-carrito');
const btnCerrarModal = document.getElementById('btn-cerrar-modal');
const listaCarrito = document.getElementById('lista-carrito');
const totalCarrito = document.getElementById('total-carrito');
const btnPagar = document.getElementById('btn-pagar');

// 3. Funciones Principales

// Renderizar las tarjetas de productos usando clases del framework
function renderizarProductos() {
    contenedorProductos.innerHTML = ''; // Limpiar contenedor
    
    productos.forEach(producto => {
        const tarjeta = document.createElement('div');
        tarjeta.className = "bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col";
        
        tarjeta.innerHTML = `
            <img class="h-48 w-full object-cover" src="${producto.img}" alt="${producto.nombre}">
            <div class="p-5 flex-grow flex flex-col justify-between">
                <div>
                    <span class="text-xs font-bold text-indigo-500 uppercase tracking-wider">${producto.categoria}</span>
                    <h4 class="text-lg font-semibold text-gray-900 mt-1">${producto.nombre}</h4>
                </div>
                <div class="mt-4 flex items-center justify-between">
                    <span class="text-xl font-bold text-gray-900">$${producto.precio.toFixed(2)}</span>
                    <button onclick="agregarAlCarrito(${producto.id})" class="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors">
                        Agregar
                    </button>
                </div>
            </div>
        `;
        contenedorProductos.appendChild(tarjeta);
    });
}

// Agregar producto al estado del carrito
function agregarAlCarrito(id) {
    const productoSeleccionado = productos.find(p => p.id === id);
    carrito.push(productoSeleccionado);
    
    actualizarInterfazCarrito();
    
    // Animación interactiva en el botón del carrito
    contadorCarrito.classList.add('badge-animacion');
    setTimeout(() => contadorCarrito.classList.remove('badge-animacion'), 300);
}

// Actualizar los elementos visuales del carrito (CORREGIDO)
function actualizarInterfazCarrito() {
    // Actualizar número en el Navbar
    contadorCarrito.textContent = carrito.length;
    
    // Actualizar lista dentro del Modal
    if (carrito.length === 0) {
        listaCarrito.innerHTML = `<p class="text-gray-500 text-center py-4">El carrito está vacío.</p>`;
        totalCarrito.textContent = "$0.00";
        return;
    }
    
    listaCarrito.innerHTML = '';
    let total = 0;
    
    carrito.forEach((item, index) => {
        total += item.precio; // Corregido: antes decía item.price || item.precio
        const elemento = document.createElement('div');
        elemento.className = "flex justify-between items-center bg-gray-50 p-2 rounded-lg border text-sm";
        elemento.innerHTML = `
            <span class="font-medium text-gray-800">${item.nombre}</span>
            <div class="flex items-center space-x-3">
                <span class="text-gray-600 font-semibold">$${item.precio.toFixed(2)}</span>
                <button onclick="eliminarDelCarrito(${index})" class="text-red-500 hover:text-red-700 font-bold">✕</button>
            </div>
        `;
        listaCarrito.appendChild(elemento);
    });
    
    totalCarrito.textContent = `$${total.toFixed(2)}`;
}
function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarInterfazCarrito();
}

// 4. Listeners (Eventos de Interactividad)
btnCarrito.addEventListener('click', () => modalCarrito.classList.remove('hidden'));
btnCerrarModal.addEventListener('click', () => modalCarrito.classList.add('hidden'));

btnPagar.addEventListener('click', () => {
    if(carrito.length > 0) {
        alert('¡Gracias por tu compra simulada! Tu orden ha sido procesada.');
        carrito = [];
        actualizarInterfazCarrito();
        modalCarrito.classList.add('hidden');
    } else {
        alert('El carrito está vacío.');
    }
});

// Inicialización de la carga de la página
document.addEventListener('DOMContentLoaded', renderizarProductos);