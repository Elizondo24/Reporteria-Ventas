
require('dotenv').config();

const express = require('express');
const { obtenerVentasAgrupadas } = require('./services/reporteService');
const { generarPDF } = require('./services/pdfService');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/reporte/ventas', async (req, res) => {
    try {
        const { fechaInicio, fechaFin } = req.query;

        if (!fechaInicio || !fechaFin) {
            return res.status(400).json({
                error: 'Debe indicar fechaInicio y fechaFin'
            });
        }

        if (
            !/^\d{4}-\d{2}-\d{2}$/.test(fechaInicio) ||
            !/^\d{4}-\d{2}-\d{2}$/.test(fechaFin) ||
            fechaInicio > fechaFin
        ) {
            return res.status(400).json({
                error: 'Las fechas no son válidas'
            });
        }

        const categorias = await obtenerVentasAgrupadas(
            fechaInicio,
            fechaFin
        );

        const archivo = await generarPDF(
            categorias,
            fechaInicio,
            fechaFin
        );

        res.download(
            require('path').join(__dirname, 'reports', archivo)
        );

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'No se pudo generar el reporte PDF',
            detalle: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
