//  ENSEÑA LAS FECHAS
const fechaHoy = new Date();
const opciones = { day: '2-digit', month: '2-digit', year: 'numeric' };
document.getElementById('fecha').textContent = fechaHoy.toLocaleDateString('es-ES', opciones);

// BASE DE DATOS
let carreras = JSON.parse(localStorage.getItem('carreras')) || [];
let vehiculos = JSON.parse(localStorage.getItem('vehiculos')) || [];

// Funcion PARA GUARDAR DATOS
// el JSON.stringify convierte un objeto a una cadena de texto

function guardarDatos() {
  localStorage.setItem('carreras', JSON.stringify(carreras));
  localStorage.setItem('vehiculos', JSON.stringify(vehiculos));
}

// el .value.trim elimina espacios sobrantes
// REGISTRO DE CARRERA
function registrarCarrera() {
  const circuito = document.getElementById('nombreCircuito').value.trim();
  const fecha = document.getElementById('fechaCarrera').value;

  if (!circuito || !fecha) {
    alert('Por favor complete todos los campos');
    return;
  }

  carreras.push({ id: Date.now(), circuito, fecha, estado: 'Programada' });
  guardarDatos();
  mostrarCarreras();
  document.getElementById('nombreCircuito').value = '';
  document.getElementById('fechaCarrera').value = '';
}

// LISTA DE LAS CARRERAS
function mostrarCarreras() {
  const contenedor = document.getElementById('listaCarreras');
  contenedor.innerHTML = '';

  if (carreras.length === 0) {
    contenedor.innerHTML = '<p class="empty">No hay carreras registradas.</p>';
    return;
  }


//   SE CREA LOS BOTONES EN EL JS PARA OPTIMIZAR CODIDGO, RECORRE LAS LISTAS 
// CREA ELEMNTOS DINAMICOS, Y LE AGREGA CONTENIDO, CREA CONTENEDORAS


  carreras.forEach((carrera, index) => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <span><b>${carrera.circuito}</b> | Fecha: ${carrera.fecha} | Estado: <b>${carrera.estado}</b></span>
      <div class="actions">
        <button onclick="editarCarrera(${index})" title="Editar"><i class="fa-solid fa-pen"></i></button>
        <button onclick="eliminarCarrera(${index})" title="Eliminar"><i class="fa-solid fa-trash"></i></button>
        <button onclick="cambiarEstadoCarrera(${index})" title="Cambiar estado"><i class="fa-solid fa-rotate"></i></button>
      </div>
    `;
    contenedor.appendChild(div);
  });
}

// FUNCION PARA EDITAR ALGUNA SELECION 
function editarCarrera(index) {
  const carrera = carreras[index];
  const nuevoCircuito = prompt('Nuevo nombre del circuito:', carrera.circuito);
  const nuevaFecha = prompt('Nueva fecha (YYYY-MM-DD):', carrera.fecha);
  if (nuevoCircuito && nuevaFecha) {
    carrera.circuito = nuevoCircuito;
    carrera.fecha = nuevaFecha;
    guardarDatos();
    mostrarCarreras();
  }
}

function eliminarCarrera(index) {
  if (confirm('¿Desea eliminar esta carrera?')) {
    carreras.splice(index, 1);
    guardarDatos();
    mostrarCarreras();
  }
}


function cambiarEstadoCarrera(index) {
  const carrera = carreras[index];
  const nuevoEstado = prompt('Nuevo estado (Programada, En curso, Finalizada):', carrera.estado);
  if (nuevoEstado) carrera.estado = nuevoEstado;
  guardarDatos();
  mostrarCarreras();
}

//  REGISTRA UN VEHICULO 
function registrarVehiculo() {
  const modelo = document.getElementById('modeloVehiculo').value.trim();
  const numero = document.getElementById('numeroVehiculo').value.trim();

  if (!modelo || !numero) {
    alert('Complete todos los campos');
    return;
  }

  vehiculos.push({ id: Date.now(), modelo, numero, estado: 'Disponible' });
  guardarDatos();
  mostrarVehiculos();
  document.getElementById('modeloVehiculo').value = '';
  document.getElementById('numeroVehiculo').value = '';
}

// FUNCION PARA ENSEÑAR LOS VEHICULOS 
function mostrarVehiculos() {
  const contenedor = document.getElementById('listaVehiculos');
  contenedor.innerHTML = '';

  if (vehiculos.length === 0) {
    contenedor.innerHTML = '<p class="empty">No hay vehículos registrados.</p>';
    return;
  }

  vehiculos.forEach((vehiculo, index) => {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <span>Modelo: ${vehiculo.modelo} | Número: ${vehiculo.numero} | Estado: <b>${vehiculo.estado}</b></span>
      <div class="actions">


        <button onclick="editarVehiculo(${index})" title="Editar"><i class="fa-solid fa-pen"></i></button>
        <button onclick="eliminarVehiculo(${index})" title="Eliminar"><i class="fa-solid fa-trash"></i></button>
        <button onclick="cambiarEstadoVehiculo(${index})" title="Cambiar estado"><i class="fa-solid fa-rotate"></i></button>
      </div>
    `;
    contenedor.appendChild(div);
  });
}

function editarVehiculo(index) {
  const v = vehiculos[index];
  const nuevoModelo = prompt('Nuevo modelo:', v.modelo);
  const nuevoNumero = prompt('Nuevo número:', v.numero);
  if (nuevoModelo && nuevoNumero) {
    v.modelo = nuevoModelo;
    v.numero = nuevoNumero;
    guardarDatos();
    mostrarVehiculos();
  }
}

// splice elimina el elemento apartir del index (arreglos)


function eliminarVehiculo(index) {
  if (confirm('¿Desea eliminar este vehículo?')) {
    vehiculos.splice(index, 1);
    guardarDatos();
    mostrarVehiculos();
  }
}

function cambiarEstadoVehiculo(index) {
  const v = vehiculos[index];

  if (v.estado === 'Disponible') {
    v.estado = 'En uso';
  } else {
    v.estado = 'Disponible';
  }

  guardarDatos();
  mostrarVehiculos();
}

mostrarCarreras();





