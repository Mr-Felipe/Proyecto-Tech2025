async function cargarDatosTablaYGraficas() {
    try {
        // Cargar el archivo CSV
        const respuesta = await fetch("./GraficasJs/energyConsumcion.csv"); 
        const texto = await respuesta.text();

        // Procesar el archivo CSV
        const lineas = texto.split('\n');
        const cuerpo = lineas.slice(1);

        const datosFiltrados = [];
        const datos2021 = [];
        const tbody = document.getElementById('tablaDatos');
        tbody.innerHTML = '';

        // Llenar la tabla y recolectar datos para las gráficas
        cuerpo.forEach(linea => {
            const columnas = linea.split(',');
            if (columnas[0] === "Colombia" && columnas[2] >= "2000" && columnas[2] <= "2021") {
                const fila = document.createElement('tr');

                const celdaEntity = document.createElement('td');
                celdaEntity.innerHTML = columnas[0].trim();
                fila.appendChild(celdaEntity);

                const celdaYear = document.createElement('td');
                celdaYear.innerHTML = columnas[2].trim();
                fila.appendChild(celdaYear);

                const celdaBiomasGeneration = document.createElement('td');
                celdaBiomasGeneration.innerHTML = columnas[3].trim();
                fila.appendChild(celdaBiomasGeneration);

                const celdaSolarGeneration = document.createElement('td');
                celdaSolarGeneration.innerHTML = columnas[4].trim();
                fila.appendChild(celdaSolarGeneration);

                const celdaWindGeneration = document.createElement('td');
                celdaWindGeneration.innerHTML = columnas[5].trim();
                fila.appendChild(celdaWindGeneration);

                const celdaHydroGeneration = document.createElement('td');
                celdaHydroGeneration.innerHTML = columnas[6].trim();
                fila.appendChild(celdaHydroGeneration);

                tbody.appendChild(fila);

                // Agregar datos al arreglo para las gráficas
                if(columnas[2] == "2021"){
                    datos2021.push({
                        year: columnas[2].trim(),
                        biomass: parseFloat(columnas[3].trim()) || 0,
                        solar: parseFloat(columnas[4].trim()) || 0,
                        wind: parseFloat(columnas[5].trim()) || 0,
                        hydro: parseFloat(columnas[6].trim()) || 0
                    });
                }else{
                datosFiltrados.push({
                    year: columnas[2].trim(),
                    biomass: parseFloat(columnas[3].trim()) || 0,
                    solar: parseFloat(columnas[4].trim()) || 0,
                    wind: parseFloat(columnas[5].trim()) || 0,
                    hydro: parseFloat(columnas[6].trim()) || 0
                });
                }   
            }
        });

        // Crear las gráficas
        if (datosFiltrados.length > 0) {
            crearGraficoBarras(datos2021);
            crearGraficoTorta(datos2021);
            crearGraficoLineas(datosFiltrados);
            crearGraficoArea(datosFiltrados);
        }
    } catch (error) {
        console.error("Error al cargar los datos:", error);
    }
}



// Crear gráfico de barras
function crearGraficoBarras(data) {
    const ctx = document.getElementById('barChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Biomasa', 'Solar', 'Eólica', 'Hidráulica'],
            datasets: [{
                label: 'Generación (TWh)',
                data: [
                    data[0]?.biomass || 0,
                    data[0]?.solar || 0,
                    data[0]?.wind || 0, 
                    data[0]?.hydro || 0,
                ],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                ],
            }]
        }
    });
}
// Crear gráfico de torta
function crearGraficoTorta(data) {
    const ctx = document.getElementById('pieChart').getContext('2d');
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Biomasa', 'Solar', 'Eólica', 'Hidráulica'],
            datasets: [{
                label: 'Generación (TWh)',
                data: [
                    data[0]?.biomass || 0,
                    data[0]?.solar || 0,
                    data[0]?.wind || 0,
                    data[0]?.hydro || 0,
                ],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                ]
            }]
        }
    });
}

// Crear gráfico de líneas
function crearGraficoLineas(data) {
    const ctx = document.getElementById('lineChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map(d => d.year),
            datasets: [
                { label: 'Biomasa', data: data.map(d => d.biomass), borderColor: 'rgba(255,99,132)', fill: false },
                { label: 'Solar', data: data.map(d => d.solar), borderColor: 'rgba(54,162,235)', fill: false },
                { label: 'Eólica', data: data.map(d => d.wind), borderColor: 'rgba(255,206,86)', fill: false },
                { label: 'Hidráulica', data: data.map(d => d.hydro), borderColor: 'rgba(75,192,192)', fill: false }
            ]
        }
    });
}

// Crear gráfico de área
function crearGraficoArea(data) {
    const ctx = document.getElementById('areaChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map(d => d.year),
            datasets: [
                { label: 'Biomasa', data: data.map(d => d.biomass), backgroundColor: 'rgba(255,99,132,.5)', fill: true },
                { label: 'Solar', data: data.map(d => d.solar), backgroundColor: 'rgba(54,162,235,.5)', fill: true },
                { label: 'Eólica', data: data.map(d => d.wind), backgroundColor: 'rgba(255,206,86,.5)', fill: true },
                { label: 'Hidráulica', data: data.map(d => d.hydro), backgroundColor: 'rgba(75,192,192,.5)', fill: true }
            ]
        }
    });
}

// Cargar los datos cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', cargarDatosTablaYGraficas);

