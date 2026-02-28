// script.js - Afro Market Mariam

// BASE DE DATOS DE PRODUCTOS
const productos = [
    // Cosmética
    {
        id: 1,
        nombre: "Manteca de Karité Orgánica",
        descripcion: "100% pura de Ghana. Hidratación profunda para piel y cabello.",
        precio: 24.99,
        categoria: "cosmetica",
        imagen: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 2,
        nombre: "Aceite de Argán Premium",
        descripcion: "El oro líquido de Marruecos. Rico en vitamina E y antioxidantes.",
        precio: 39.99,
        categoria: "cosmetica",
        imagen: "https://images.pexels.com/photos/6621475/pexels-photo-6621475.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 3,
        nombre: "Jabón Negro Africano",
        descripcion: "Elaborado con ceniza de cocoa y manteca de karité.",
        precio: 18.50,
        categoria: "cosmetica",
        imagen: "https://images.pexels.com/photos/5069275/pexels-photo-5069275.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 4,
        nombre: "Crema Facial de Baobab",
        descripcion: "Antioxidante natural con extracto de baobab.",
        precio: 29.99,
        categoria: "cosmetica",
        imagen: "https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    
    // Comida
    {
        id: 5,
        nombre: "Arroz Jollof Especiado",
        descripcion: "Mezcla tradicional con 12 especias africanas.",
        precio: 12.99,
        categoria: "comida",
        imagen: "https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 6,
        nombre: "Harina de Fufu de Ñame",
        descripcion: "Auténtica receta de Ghana. Sin gluten.",
        precio: 9.99,
        categoria: "comida",
        imagen: "https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 7,
        nombre: "Aceite de Palma Rojo",
        descripcion: "Extraído a mano en Guinea. Rico en vitaminas.",
        precio: 14.99,
        categoria: "comida",
        imagen: "https://images.pexels.com/photos/4198065/pexels-photo-4198065.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 8,
        nombre: "Salsa de Maní Africana",
        descripcion: "Receta tradicional de Senegal. Cremosa y especiada.",
        precio: 11.99,
        categoria: "comida",
        imagen: "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    
    // Artesanía
    {
        id: 9,
        nombre: "Máscara Tribal Ébano",
        descripcion: "Tallada a mano en madera de ébano. Pieza única.",
        precio: 189.00,
        categoria: "artesania",
        imagen: "https://images.pexels.com/photos/6129490/pexels-photo-6129490.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 10,
        nombre: "Cesta Tejida Ashanti",
        descripcion: "Tejido tradicional con hojas de palma.",
        precio: 59.99,
        categoria: "artesania",
        imagen: "https://images.pexels.com/photos/5952022/pexels-photo-5952022.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 11,
        nombre: "Tambor Djembe Profesional",
        descripcion: "Sonido auténtico. Cuerpo de caoba y piel de cabra.",
        precio: 249.99,
        categoria: "artesania",
        imagen: "https://images.pexels.com/photos/3772632/pexels-photo-3772632.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    
    // Ropa
    {
        id: 12,
        nombre: "Túnica Dashiki",
        descripcion: "Estampado wax de algodón. Confección artesanal.",
        precio: 89.99,
        categoria: "ropa",
        imagen: "https://images.pexels.com/photos/6311386/pexels-photo-6311386.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 13,
        nombre: "Pantalón Kente",
        descripcion: "Tejido kente auténtico de Ghana.",
        precio: 129.99,
        categoria: "ropa",
        imagen: "https://images.pexels.com/photos/1082529/pexels-photo-1082529.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 14,
        nombre: "Turbante de Seda",
        descripcion: "Seda natural con estampado batik.",
        precio: 49.99,
        categoria: "ropa",
        imagen: "https://images.pexels.com/photos/4577039/pexels-photo-4577039.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: 15,
        nombre: "Vestido Boubou",
        descripcion: "Elegancia y tradición. Bordados a mano.",
        precio: 159.99,
        categoria: "ropa",
        imagen: "https://images.pexels.com/photos/7674508/pexels-photo-7674508.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
];

// Estado de la aplicación
let carrito = [];
let categoriaActual = 'todos';

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    mostrarProductos(productos);
    cargarCarritoStorage();
    actualizarContadorCarrito();
    actualizarCarritoUI();
    
    document.getElementById('buscador').addEventListener('input', (e) => {
        buscarProductos(e.target.value);
    });
});

// Mostrar productos
function mostrarProductos(productosAMostrar) {
    const contenedor = document.getElementById('productos');
    
    if (productosAMostrar.length === 0) {
        contenedor.innerHTML = '<div class="cargando">😕 No se encontraron productos</div>';
        return;
    }
    
    contenedor.innerHTML = productosAMostrar.map(producto => `
        <div class="producto-card" data-categoria="${producto.categoria}">
            <img src="${producto.imagen}" 
                 alt="${producto.nombre}" 
                 class="producto-imagen"
                 loading="lazy"
                 onerror="this.src='https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=600'">
            
            <div class="producto-info">
                <span class="producto-categoria">${getCategoriaNombre(producto.categoria)}</span>
                <h3 class="producto-nombre">${producto.nombre}</h3>
                <p class="producto-descripcion">${producto.descripcion}</p>
                
                <div class="producto-precio">
                    ${producto.precio.toFixed(2)}€
                </div>
                
                <button class="btn-agregar" onclick="agregarAlCarrito(${producto.id})">
                    🛒 AÑADIR AL CARRITO
                </button>
            </div>
        </div>
    `).join('');
}

function getCategoriaNombre(categoria) {
    const nombres = {
        'cosmetica': '💄 COSMÉTICA',
        'comida': '🍚 COMIDA',
        'artesania': '🎨 ARTESANÍA',
        'ropa': '👗 ROPA'
    };
    return nombres[categoria] || categoria;
}

function filtrar(categoria) {
    categoriaActual = categoria;
    
    document.querySelectorAll('.filtros button').forEach(btn => {
        btn.classList.remove('activo');
    });
    event.target.classList.add('activo');
    
    if (categoria === 'todos') {
        mostrarProductos(productos);
    } else {
        const filtrados = productos.filter(p => p.categoria === categoria);
        mostrarProductos(filtrados);
    }
}

function buscarProductos(termino) {
    termino = termino.toLowerCase().trim();
    
    if (termino === '') {
        if (categoriaActual === 'todos') {
            mostrarProductos(productos);
        } else {
            const filtrados = productos.filter(p => p.categoria === categoriaActual);
            mostrarProductos(filtrados);
        }
        return;
    }
    
    const resultados = productos.filter(producto => 
        producto.nombre.toLowerCase().includes(termino) ||
        producto.descripcion.toLowerCase().includes(termino) ||
        producto.categoria.toLowerCase().includes(termino)
    );
    
    mostrarProductos(resultados);
    
    if (resultados.length === 0) {
        mostrarNotificacion('🔍 No hay resultados para "' + termino + '"', 'info');
    }
}

// FUNCIONES DEL CARRITO
function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    
    if (!producto) return;
    
    const existeEnCarrito = carrito.find(item => item.id === id);
    
    if (existeEnCarrito) {
        existeEnCarrito.cantidad += 1;
    } else {
        carrito.push({
            ...producto,
            cantidad: 1
        });
    }
    
    guardarCarritoStorage();
    actualizarContadorCarrito();
    actualizarCarritoUI();
    mostrarNotificacion(`✅ ${producto.nombre} añadido`, 'success');
    
    const boton = event.target;
    boton.style.transform = 'scale(0.95)';
    setTimeout(() => {
        boton.style.transform = 'scale(1)';
    }, 200);
}

function eliminarDelCarrito(id) {
    const producto = carrito.find(item => item.id === id);
    carrito = carrito.filter(item => item.id !== id);
    guardarCarritoStorage();
    actualizarContadorCarrito();
    actualizarCarritoUI();
    mostrarNotificacion(`${producto.nombre} eliminado`, 'info');
}

function actualizarCantidad(id, nuevaCantidad) {
    const item = carrito.find(i => i.id === id);
    
    if (item) {
        if (nuevaCantidad <= 0) {
            eliminarDelCarrito(id);
            return;
        }
        
        item.cantidad = nuevaCantidad;
        guardarCarritoStorage();
        actualizarContadorCarrito();
        actualizarCarritoUI();
    }
}

function vaciarCarrito() {
    if (carrito.length === 0) {
        mostrarNotificacion('ℹ️ El carrito está vacío', 'info');
        return;
    }
    
    if (confirm('¿Vaciar el carrito?')) {
        carrito = [];
        guardarCarritoStorage();
        actualizarContadorCarrito();
        actualizarCarritoUI();
        mostrarNotificacion('Carrito vaciado', 'info');
    }
}

function actualizarContadorCarrito() {
    const contador = document.getElementById('contador');
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    contador.textContent = totalItems;
    
    contador.style.transform = 'scale(1.3)';
    setTimeout(() => {
        contador.style.transform = 'scale(1)';
    }, 200);
}

function actualizarCarritoUI() {
    const itemsCarrito = document.getElementById('itemsCarrito');
    const totalCarrito = document.getElementById('totalCarrito');
    
    if (carrito.length === 0) {
        itemsCarrito.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: var(--gray-3);">
                🛒 Tu carrito está vacío
            </div>
        `;
        totalCarrito.textContent = '0.00€';
        document.getElementById('btnVaciar').style.display = 'none';
        return;
    }
    
    document.getElementById('btnVaciar').style.display = 'block';
    
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    totalCarrito.textContent = `${total.toFixed(2)}€`;
    
    itemsCarrito.innerHTML = carrito.map(item => `
        <div class="carrito-item">
            <img src="${item.imagen}" alt="${item.nombre}" class="carrito-item-img"
                 onerror="this.src='https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=400'">
            <div class="carrito-item-info">
                <h4 class="carrito-item-nombre">${item.nombre}</h4>
                <p class="carrito-item-precio">${item.precio.toFixed(2)}€</p>
                <div class="carrito-item-cantidad">
                    <button class="btn-cantidad" onclick="actualizarCantidad(${item.id}, ${item.cantidad - 1})">−</button>
                    <span class="cantidad">${item.cantidad}</span>
                    <button class="btn-cantidad" onclick="actualizarCantidad(${item.id}, ${item.cantidad + 1})">+</button>
                    <button class="btn-eliminar" onclick="eliminarDelCarrito(${item.id})">x</button>
                </div>
            </div>
            <div class="carrito-item-subtotal">${(item.precio * item.cantidad).toFixed(2)}€</div>
        </div>
    `).join('');
}

function guardarCarritoStorage() {
    localStorage.setItem('afroMarketCarrito', JSON.stringify(carrito));
}

function cargarCarritoStorage() {
    const carritoGuardado = localStorage.getItem('afroMarketCarrito');
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
    }
}

function enviarPedido() {
    if (carrito.length === 0) {
        mostrarNotificacion('❌ El carrito está vacío', 'error');
        return;
    }
    
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    
    let mensaje = "🛍️ *PEDIDO AFRO MARKET MARIAM*\n";
    mensaje += "══════════════════\n\n";
    mensaje += "*PRODUCTOS:*\n";
    
    carrito.forEach((item, index) => {
        mensaje += `${index + 1}. ${item.nombre}\n`;
        mensaje += `   Cantidad: ${item.cantidad} x ${item.precio.toFixed(2)}€\n`;
        mensaje += `   Subtotal: ${(item.precio * item.cantidad).toFixed(2)}€\n\n`;
    });
    
    mensaje += "══════════════════\n";
    mensaje += `*TOTAL: ${total.toFixed(2)}€*\n\n`;
    
    mensaje += "*DATOS DE CONTACTO:*\n";
    mensaje += "Nombre:\n";
    mensaje += "Teléfono:\n";
    mensaje += "Dirección:\n\n";
    mensaje += "¡Gracias por tu compra! 🌍";
    
    const mensajeCodificado = encodeURIComponent(mensaje);
    const numeroWhatsApp = "34632410434"; // ¡CAMBIA ESTE NÚMERO!
    
    window.open(`https://wa.me/${numeroWhatsApp}?text=${mensajeCodificado}`, '_blank');
    mostrarNotificacion('📱 Abriendo WhatsApp...', 'success');
}

function mostrarNotificacion(mensaje, tipo = 'success') {
    const colores = {
        success: '#2E7D32',
        error: '#D32F2F',
        warning: '#ED6C02',
        info: '#0288D1'
    };
    
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion';
    notificacion.style.borderLeftColor = colores[tipo];
    notificacion.innerHTML = `
        <span>${tipo === 'success' ? '✅' : tipo === 'error' ? '❌' : tipo === 'warning' ? '⚠️' : 'ℹ️'}</span>
        <span>${mensaje}</span>
    `;
    
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.remove();
    }, 3000);
}

function toggleCarrito() {
    const carrito = document.getElementById('carrito');
    const overlay = document.getElementById('overlay');
    
    carrito.classList.toggle('abierto');
    overlay.classList.toggle('visible');
    
    if (carrito.classList.contains('abierto')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const carrito = document.getElementById('carrito');
        if (carrito.classList.contains('abierto')) {
            toggleCarrito();
        }
    }
});