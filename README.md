# Sistema de Reportería de Ventas

## Descripción
Prototipo desarrollado en Node.js que utiliza jsreport para generar reportes PDF de ventas a partir de la base de datos AdventureWorks2025.

## Tecnologías utilizadas
- Node.js
- Express
- SQL Server
- Microsoft SQL Server ODBC Driver 18
- jsreport
- Handlebars
- HTML y CSS

## Funcionalidades
- Conexión con SQL Server mediante autenticación de Windows.
- Consulta de ventas por rango de fechas.
- Agrupación de productos por categoría.
- Cálculo de cantidad total vendida, monto total y precio promedio por unidad.
- Clasificación de productos en Alta Venta y Baja Venta.
- Generación de reportes PDF.

## Ejecución
1. Instalar las dependencias con `npm install`.
2. Configurar las variables de conexión en `.env`.
3. Ejecutar el servidor con `node server.js`.
4. Abrir la siguiente ruta en el navegador:

`http://localhost:3000/reporte/ventas?fechaInicio=2022-05-30&fechaFin=2025-06-29`

## Reportes generados
Los archivos PDF de prueba se encuentran en la carpeta `reports/`.