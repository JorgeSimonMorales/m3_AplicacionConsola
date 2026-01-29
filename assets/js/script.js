function toNumber(input) {
  const n = Number(input);
  return Number.isFinite(n) ? n : null;
}

function askNumber(message) {
  let value = null;
  while (value === null) {
    const raw = prompt(message);
    if (raw === null) return null;
    const parsed = toNumber(raw.trim());
    if (parsed === null) {
      alert("Entrada inválida. Por favor, ingresa un número válido.");
    } else {
      value = parsed;
    }
  }
  return value;
}

function sumar(a, b) {
  return a + b;
}
function restar(a, b) {
  return a - b;
}
function multiplicar(a, b) {
  return a * b;
}
function dividir(a, b) {
  if (b === 0) return null;
  return a / b;
}
function promedio(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return null;
  let total = 0;
  for (let i = 0; i < arr.length; i++) total += arr[i];
  return total / arr.length;
}

const Usuario = {
  nombre: "Invitado",
  historialOperaciones: [],

  setNombre(n) {
    if (typeof n === "string" && n.trim().length > 0) {
      this.nombre = n.trim();
    }
  },

  registrarOperacion(op) {
    const registro = {
      ...op,
      fecha: new Date().toLocaleString(),
    };
    this.historialOperaciones.push(registro);
  },

  listarHistorial() {
    if (this.historialOperaciones.length === 0) {
      console.log("No hay operaciones registradas aún.");
      return;
    }
    console.log("=== Historial de operaciones ===");
    this.historialOperaciones.forEach((item, idx) => {
      console.log(
        `${idx + 1}. [${item.fecha}] ${item.tipo} -> a: ${item.a}, b: ${item.b}, resultado: ${item.resultado}`,
      );
    });
  },

  filtrarPorTipo(tipo) {
    return this.historialOperaciones.filter((op) => op.tipo === tipo);
  },
};

const productos = [
  { id: 1, nombre: "Cuaderno", precio: 1990 },
  { id: 2, nombre: "Lápiz", precio: 500 },
  { id: 3, nombre: "Regla", precio: 1200 },
  { id: 4, nombre: "Goma", precio: 700 },
];

function listarProductos() {
  console.log("=== Productos disponibles ===");
  productos.forEach((p) => {
    console.log(`#${p.id} - ${p.nombre} ($${p.precio})`);
  });
}

function productosBaratos(umbral) {
  return productos.filter((p) => p.precio <= umbral);
}

function nombresDeProductos() {
  return productos.map((p) => p.nombre);
}

function mostrarMenu() {
  return `
=== Menú Principal ===
1) Operaciones matemáticas
2) Arreglos y ciclos
3) Historial de operaciones
4) Cambiar nombre de usuario
0) Salir
`;
}

function menuOperaciones() {
  return `
--- Operaciones ---
a) Sumar
b) Restar
c) Multiplicar
d) Dividir
e) Promedio de una lista
x) Volver
`;
}

function ejecutarOperaciones() {
  let opcion = "";
  while (opcion !== "x") {
    opcion = prompt(menuOperaciones());
    if (opcion === null) return;
    opcion = opcion.trim().toLowerCase();

    switch (opcion) {
      case "a": {
        const a = askNumber("Ingresa el primer número (a):");
        if (a === null) break;
        const b = askNumber("Ingresa el segundo número (b):");
        if (b === null) break;
        const r = sumar(a, b);
        alert(`Resultado de sumar: ${r}`);
        Usuario.registrarOperacion({ tipo: "sumar", a, b, resultado: r });
        console.log("Suma:", { a, b, r });
        break;
      }
      case "b": {
        const a = askNumber("Ingresa el primer número (a):");
        if (a === null) break;
        const b = askNumber("Ingresa el segundo número (b):");
        if (b === null) break;
        const r = restar(a, b);
        alert(`Resultado de restar: ${r}`);
        Usuario.registrarOperacion({ tipo: "restar", a, b, resultado: r });
        console.log("Resta:", { a, b, r });
        break;
      }
      case "c": {
        const a = askNumber("Ingresa el primer número (a):");
        if (a === null) break;
        const b = askNumber("Ingresa el segundo número (b):");
        if (b === null) break;
        const r = multiplicar(a, b);
        alert(`Resultado de multiplicar: ${r}`);
        Usuario.registrarOperacion({ tipo: "multiplicar", a, b, resultado: r });
        console.log("Multiplicación:", { a, b, r });
        break;
      }
      case "d": {
        const a = askNumber("Ingresa el primer número (a):");
        if (a === null) break;
        const b = askNumber("Ingresa el segundo número (b):");
        if (b === null) break;
        const r = dividir(a, b);
        if (r === null) {
          alert("No se puede dividir por cero.");
        } else {
          alert(`Resultado de dividir: ${r}`);
          Usuario.registrarOperacion({ tipo: "dividir", a, b, resultado: r });
          console.log("División:", { a, b, r });
        }
        break;
      }
      case "e": {
        const cantidad = askNumber("¿Cuántos números quieres promediar?");
        if (cantidad === null) break;
        if (cantidad <= 0) {
          alert("La cantidad debe ser mayor a 0.");
          break;
        }
        const arr = [];
        for (let i = 0; i < cantidad; i++) {
          const n = askNumber(`Número #${i + 1}:`);
          if (n === null) {
            alert("Operación cancelada.");
            return;
          }
          arr.push(n);
        }
        const r = promedio(arr);
        alert(`Promedio: ${r}`);
        console.log("Promedio:", { arr, r });
        Usuario.registrarOperacion({
          tipo: "promedio",
          a: arr[0],
          b: arr[1],
          resultado: r,
        });
        break;
      }
      case "x":
        alert("Volviendo al menú principal...");
        break;
      default:
        alert("Opción inválida. Intenta nuevamente.");
    }
  }
}

function ejecutarArreglosYCiclos() {
  let salir = false;
  while (!salir) {
    const opcion = prompt(`
--- Arreglos y ciclos ---
1) Listar productos (forEach)
2) Ver nombres de productos (map)
3) Filtrar productos baratos (filter)
4) Recorrer con for y while
0) Volver
`);
    if (opcion === null) return;

    switch (opcion.trim()) {
      case "1":
        listarProductos();
        alert("Revisa la consola para ver el listado.");
        break;
      case "2":
        console.log("Nombres:", nombresDeProductos());
        alert("Nombres de productos impresos en consola.");
        break;
      case "3": {
        const umbral = askNumber("Ingresa el precio máximo (umbral):");
        if (umbral === null) break;
        const baratos = productosBaratos(umbral);
        console.log(`Productos <= $${umbral}:`, baratos);
        alert("Filtrado impreso en consola.");
        break;
      }
      case "4": {
        console.log("Recorrido con for:");
        for (let i = 0; i < productos.length; i++) {
          console.log(`i=${i}`, productos[i]);
        }
        console.log("Recorrido con while:");
        let j = 0;
        while (j < productos.length) {
          console.log(`j=${j}`, productos[j]);
          j++;
        }
        alert("Recorridos impresos en consola.");
        break;
      }
      case "0":
        salir = true;
        break;
      default:
        alert("Opción inválida.");
    }
  }
}

const app = {
  start() {
    console.clear();
    console.log("=== Aplicación de Consola — Módulo 3 ===");
    console.log("Consejo: usa la consola para ver resultados detallados.");
    const nombre = prompt("Bienvenido/a. ¿Cómo te llamas?");
    if (nombre !== null) {
      Usuario.setNombre(nombre);
    }
    alert(`Hola, ${Usuario.nombre}. ¡Comencemos!`);

    let continuar = true;
    while (continuar) {
      const opcion = prompt(mostrarMenu());
      if (opcion === null) {
        alert("Aplicación finalizada.");
        break;
      }
      switch (opcion.trim()) {
        case "1":
          ejecutarOperaciones();
          break;
        case "2":
          ejecutarArreglosYCiclos();
          break;
        case "3":
          Usuario.listarHistorial();
          alert("Historial impreso en consola.");
          break;
        case "4": {
          const nuevo = prompt("Ingresa tu nuevo nombre:");
          if (nuevo !== null) {
            Usuario.setNombre(nuevo);
            alert(`Nombre actualizado: ${Usuario.nombre}`);
          }
          break;
        }
        case "0":
          continuar = false;
          alert("Gracias por usar la aplicación. ¡Hasta pronto!");
          break;
        default:
          alert("Opción inválida. Intenta nuevamente.");
      }
    }
  },
};

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("startBtn");
  if (btn) btn.addEventListener("click", () => app.start());
});

window.app = app;
window.Usuario = Usuario;
