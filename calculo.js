document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('enviar');
    
    button.addEventListener('click', async () => {
        const consumoM = document.getElementById('consUsuaMensual').value;
        const resultado = document.getElementById('resultado');

        // Validar el consumo ingresado
        if (!isNumeric(consumoM) || consumoM <= 0) {
            resultado.innerHTML = "Por favor, ingrese un valor numérico positivo para el consumo mensual.";
            resultado.style.color = 'red'; // Color para error
            return; // Salir de la función si hay un error
        }

        // Cargar datos del CSV
        await cargarCSVCalculadora("2021", 4); // Solo energía solar y año 2021 (4 es el índice para energía solar)
        
        if (valorSolar === null || isNaN(valorSolar)) {
            resultado.innerHTML = "Error al cargar los datos de energía. Verifique el archivo CSV.";
            resultado.style.color = 'red'; // Color para error
            return; // Salir de la función si no se cargaron los datos
        }

        // Convertir consumo mensual de kWh a TWh (dividir por 1000)
        let consuTA_TWh = parseFloat(consumoM) / 1000; // Convertir kWh a TWh

        // Calcular el consumo anual en TWh
        let consumoAnualTWh = consuTA_TWh * 12; // Multiplicar por 12 para obtener el consumo anual

        // Calcular porcentaje
        let consumoT = (consumoAnualTWh) / valorSolar; // Calcular porcentaje

        // Limpiar contenido anterior y aplicar nuevo color según el resultado
        if (consumoT > 100) {
            resultado.innerHTML = `Su consumo representa el <strong>${consumoT.toFixed(2)}%</strong> del total de energía solar disponible. Esto sugiere que está utilizando toda la producción solar disponible y posiblemente también energía de otras fuentes.`;
            resultado.style.color = '#20B2AA'; // Cambia a azul verdoso (lightseagreen)
        } else {
            resultado.innerHTML = `Su consumo representa el <strong>${consumoT.toFixed(2)}%</strong> del total de energía solar disponible.`;
            resultado.style.color = 'green'; // Cambia a verde para consumo normal
        }
    });
});

// Función para validar si un valor es numérico
function isNumeric(value) {
    return !isNaN(value) && !isNaN(parseFloat(value));
}

async function cargarCSVCalculadora(año, energia) {
    try {
        const respuesta = await fetch("GraficasJs/energyConsumcion.csv"); // Cargar el archivo CSV
        if (!respuesta.ok) {
            throw new Error(`HTTP error! status: ${respuesta.status}`); // Manejar errores HTTP
        }
        
        const texto = await respuesta.text(); // Leer el contenido como texto 
        const lineas = texto.split('\n'); // Dividir el contenido por filas
        const cuerpo = lineas.slice(1); // Obtener filas de datos 
        cuerpo.forEach((linea) => {
            const columnas = linea.split(','); // Dividir columnas por coma
            // Verificar si la línea tiene el número correcto de columnas        
            if (columnas[0] === "Colombia" && columnas[2] === año) {
                valorSolar = parseFloat(columnas[energia]); // Obtener el valor de energía solar en TWh
                console.log(`Valor de energía Solar para ${año}: ${valorSolar}`); // Log para depuración
            }
        });
    } catch (error) {
        console.error('Error al cargar el CSV:', error);
    }
}