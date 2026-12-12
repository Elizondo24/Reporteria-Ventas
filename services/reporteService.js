
const { sql, conectarDB } = require('../config/database');

async function obtenerVentas(fechaInicio, fechaFin) {
    try {
        const pool = await conectarDB();

        const resultado = await pool.request()
            .input('FechaInicio', sql.Date, fechaInicio)
            .input('FechaFin', sql.Date, fechaFin)
            .query(`
                SELECT
                    pc.Name AS Categoria,
                    p.Name AS Producto,
                    SUM(sod.OrderQty) AS CantidadTotalVendida,
                    SUM(sod.LineTotal) AS MontoTotalVentas,
                    CAST(
                        SUM(sod.LineTotal) /
                        NULLIF(SUM(sod.OrderQty), 0)
                        AS DECIMAL(18,2)
                    ) AS PrecioPromedioUnidad,
                    CASE
                        WHEN SUM(sod.OrderQty) > 500
                            THEN 'Alta Venta'
                        ELSE 'Baja Venta'
                    END AS Clasificacion
                FROM Sales.SalesOrderHeader soh
                INNER JOIN Sales.SalesOrderDetail sod
                    ON soh.SalesOrderID = sod.SalesOrderID
                INNER JOIN Production.Product p
                    ON sod.ProductID = p.ProductID
                INNER JOIN Production.ProductSubcategory psc
                    ON p.ProductSubcategoryID = psc.ProductSubcategoryID
                INNER JOIN Production.ProductCategory pc
                    ON psc.ProductCategoryID = pc.ProductCategoryID
                WHERE
                    soh.OrderDate >= @FechaInicio
                    AND soh.OrderDate < DATEADD(DAY, 1, @FechaFin)
                GROUP BY pc.Name, p.Name
                ORDER BY MontoTotalVentas DESC;
            `);

        return resultado.recordset;

    } catch (error) {
        console.error('Error al obtener las ventas:', error.message);
        throw error;
    }
}

async function obtenerVentasAgrupadas(fechaInicio, fechaFin) {
    const ventas = await obtenerVentas(fechaInicio, fechaFin);
    const grupos = {};

    ventas.forEach(venta => {
        if (!grupos[venta.Categoria]) {
            grupos[venta.Categoria] = [];
        }

        grupos[venta.Categoria].push(venta);
    });

    return Object.keys(grupos).map(nombre => ({
        nombre,
        productos: grupos[nombre]
    }));
}

module.exports = {
    obtenerVentas,
    obtenerVentasAgrupadas
};
