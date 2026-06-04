// Variables

let productos = [];

const carrito =
    JSON.parse(localStorage.getItem("carrito")) || [];

// Mostrar productos

function mostrarProducto(productosFiltrados,contenedor) {
    productosFiltrados.forEach(producto => {

// Verifica si esta en el carrito

        const productoEnCarrito = carrito.find(item => item.id == producto.id);
        let botonHTML = "";

// Si esta en el carrito

        if(productoEnCarrito) {
            botonHTML = `
            <div class="contador">
                <button class="menos-btn" data-id="${producto.id}"> - </button>
                <span> ${productoEnCarrito.cantidad} </span>
                <button class="mas-btn" data-id="${producto.id}"> + </button>
            </div> `; }

// Si no esta

        else {
            botonHTML = `
            <button class="btn btn-success agregar-btn" data-id="${producto.id}"> Agregar </button>`;
        }

// Html

        contenedor.innerHTML += `
        <div class="card">
            <img src="${producto.imagen}" class="card-img-top">
            <div class="card-body">
                <h5> ${producto.nombre} </h5>
                <h4> $${producto.precio.toLocaleString("es-AR")} </h4>
                <div class="contador-container">
                    ${botonHTML}
                </div>
            </div>
        </div> `;});
}

// Contenedores

const procesadorContainer = document.getElementById("procesador-conteiner");
const gpuConteiner = document.getElementById("gpu-conteiner");
const memoriaConteiner =document.getElementById("memoria-conteiner");
const ssdConteiner =document.getElementById("ssd-conteiner");

// Fetch

fetch("../data/productos.json")

.then(response => response.json())

.then(data => {
    productos = data;

// Filtros

    const procesadores = productos.filter(producto => producto.categoria =="procesador");
    const gpu = productos.filter(producto =>producto.categoria =="placa de video");
    const memorias = productos.filter(producto => producto.categoria =="memoria");
    const almacenamiento = productos.filter(producto => producto.categoria =="almacenamiento");

// Mostrar contenedores
    if(procesadorContainer) {
        mostrarProducto(procesadores, procesadorContainer);
    }

    if(gpuConteiner) {
        mostrarProducto(gpu,gpuConteiner);
    }

    if(memoriaConteiner) {
        mostrarProducto(memorias,memoriaConteiner);
    }

    if(ssdConteiner) {
        mostrarProducto(almacenamiento,ssdConteiner);
    }

    activarBotones();
    mostrarCarrito();

// Redireccion desde Index

    setTimeout(() => {
    const hash = window.location.hash;
    if(hash){
        const elemento = document.querySelector(hash);
        if(elemento){
            elemento.scrollIntoView({behavior: "smooth"});}}}, 50);
});

// Activar botones

function activarBotones() {

// Agregar

    const botonesAgregar = document.querySelectorAll(".agregar-btn");
    botonesAgregar.forEach(boton => {
        boton.addEventListener("click",agregarAlCarrito);
    });

// Boton +

    const botonesMas = document.querySelectorAll(".mas-btn");
    botonesMas.forEach(boton => {
        boton.addEventListener("click", sumarDesdeProductos);
    });

// Boton -

    const botonesMenos = document.querySelectorAll(".menos-btn");
    botonesMenos.forEach(boton => {
        boton.addEventListener("click",restarDesdeProductos);
    });

}

// Agregar al carrito

function agregarAlCarrito(e) {
    const id = Number(e.target.dataset.id);
    const productoSeleccionado =productos.find(producto =>producto.id == id);
    const productoConCantidad = {
        ...productoSeleccionado,cantidad: 1
    };

    carrito.push(productoConCantidad);

//Alerta SweetAlert

// --------------------------------- //

    Swal.fire({
    toast: true,
    position: "top-end",
    icon: "success",
    title: "Producto agregado al carrito",
    showConfirmButton: false,
    timer: 1500,
    timerProgressBar: true,
    background: "#0d180a",
    color: "#397041",
    })
// --------------------------------- //

    actualizarEstado()
}

// Sumar desde carrito

function sumarDesdeProductos(e) {
    const id = Number(e.target.dataset.id);
    const producto = carrito.find(producto =>producto.id == id);
    producto.cantidad++;
    actualizarEstado()
}

// Restar desde carrito

function restarDesdeProductos(e) {
    const id = Number(e.target.dataset.id);
    const producto = carrito.find(producto =>producto.id == id);

// Si hay mas de 1

    if(producto.cantidad > 1) {
        producto.cantidad--;
    }

// Si hay 1

    else {
        const index = carrito.findIndex(producto =>producto.id == id);
        carrito.splice(index, 1);
    }
    actualizarEstado()
}

// Actualizar productos

function actualizarProductos() {

    if(procesadorContainer)
        procesadorContainer.innerHTML = "";

    if(gpuConteiner)
        gpuConteiner.innerHTML = "";

    if(memoriaConteiner)
        memoriaConteiner.innerHTML = "";

    if(ssdConteiner)
        ssdConteiner.innerHTML = "";

    const procesadores = productos.filter(producto =>producto.categoria =="procesador");
    const gpu =productos.filter(producto =>producto.categoria =="placa de video");
    const memorias = productos.filter(producto =>producto.categoria =="memoria");
    const almacenamiento =productos.filter(producto =>producto.categoria =="almacenamiento");

    if(procesadorContainer) {
        mostrarProducto(procesadores, procesadorContainer);
    }

    if(gpuConteiner) {
        mostrarProducto(gpu, gpuConteiner);
    }

    if(memoriaConteiner) {
        mostrarProducto(memorias,memoriaConteiner);
    }

    if(ssdConteiner) {
        mostrarProducto(almacenamiento, ssdConteiner);
    }

    activarBotones();
}

// LocalStorage

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Mostrar carrito

function mostrarCarrito() {
    const contenedor = document.getElementById("carrito-contenedor");

    if(!contenedor) return;
    contenedor.innerHTML = "";
    if(carrito.length === 0){
    contenedor.innerHTML = `
        <h2 class="seccion carrito-vacio">
            Tu carrito está vacío
        </h2>`;

    actualizarResumen();
    return;
}
    carrito.forEach(producto => {
        contenedor.innerHTML += `
        <div class="producto-carrito">
            <div class="producto-info">
                <img src="${producto.imagen}" alt="">
                <div class="producto-detalles">
                    <h4> ${producto.nombre} </h4>
                    <h4> $ ${producto.precio.toLocaleString("es-AR")} </h4>
                    <div class="cantidad">
                        <button onclick="restarDesdeCarrito(${producto.id})"> - </button>
                        <span> ${producto.cantidad} </span>
                        <button onclick="sumarDesdeCarrito(${producto.id})"> + </button>
                    </div>
                </div>
            </div>
            <div class="precio">
                $${(producto.precio * producto.cantidad).toLocaleString("es-AR")}
            </div>
        </div> `;
    });

    actualizarResumen();
}

// Sumar carrito

function sumarDesdeCarrito(id) {
    const producto =carrito.find(producto => producto.id == id);
    producto.cantidad++;
    actualizarEstado()
}

// Restar carrito

function restarDesdeCarrito(id) {
    const producto =
        carrito.find(producto =>producto.id == id);
    if(producto.cantidad > 1) {
        producto.cantidad--;
    }

    else {
        const index = carrito.findIndex(producto =>producto.id == id);
        carrito.splice(index, 1);
    }
    actualizarEstado() 
}

// Restablece el scroll

const hash = window.location.hash;
if(hash){
    setTimeout(() => {const elemento = document.querySelector(hash);
        if(elemento){
            elemento.scrollIntoView({behavior: "smooth"});
        }
    }, 100);
}


// Resumen

function actualizarResumen() {
    const productosTexto = document.getElementById("productos");
    const totalTexto = document.getElementById( "total");
    if(!productosTexto || !totalTexto) {
        return;
    }
    const cantidadTotal = carrito.reduce((acc, producto) => acc + producto.cantidad, 0);
    productosTexto.innerText = `${cantidadTotal} productos`;
    let total = 0;
    carrito.forEach(producto => {
        total += producto.precio * producto.cantidad;
    });
    totalTexto.innerText = `Total: $${total.toLocaleString("es-AR")}`;
}

function actualizarEstado() {
    guardarCarrito();
    actualizarProductos();
    mostrarCarrito()
}

// Reseteo al finalizar

const formulario = document.querySelector(".formulario");

if(formulario){
    formulario.addEventListener("submit",(e) => {
            e.preventDefault();

// Alerta SweetAlert al finalizar compra

            Swal.fire({
                title: "¡Compra realizada!",
                text: "Gracias por comprar en Code-Inc",
                icon: "success",
                background: "#0d180a",
                color: "#397041",
                buttonsStyling: false,
                customClass: {
                    confirmButton:
                        "btn btn-outline-success btn-lg"}

// --------------------------------- //

            }).then(() => {
                localStorage.removeItem("carrito");
                window.location.href ="../index.html";});
        });
}


