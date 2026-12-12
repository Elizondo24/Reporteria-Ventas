


const fs = require('fs');
const path = require('path');
const jsreport = require('jsreport')({
    extensions: {
        express: { enabled: false },
        studio: { enabled: false }
    }
});

let inicializacion = null;

async function generarPDF(datos, fechaInicio, fechaFin) {
    try {
        if (!inicializacion) {
            inicializacion = jsreport.init();
        }

        await inicializacion;

        const plantilla = fs.readFileSync(
            path.join(__dirname, '../templates/reporteVentas.html'),
            'utf8'
        );

        const categorias = datos.map(categoria => ({
            ...categoria,
            productos: categoria.productos.map(producto => ({
                ...producto,
                clase: producto.Clasificacion === 'Alta Venta'
                    ? 'alta'
                    : 'baja'
            }))
        }));

        const resultado = await jsreport.render({
            template: {
                content: plantilla,
                engine: 'handlebars',
                recipe: 'chrome-pdf',
                chrome: {
                    format: 'A4',
                    displayHeaderFooter: true,
                    marginTop: '15mm',
                    marginBottom: '20mm',
                    headerTemplate: '<div></div>',
                    footerTemplate: `
                        <div style="font-size:9px; width:100%;
                            text-align:center; color:#666;">
                            Página <span class="pageNumber"></span>
                            de <span class="totalPages"></span>
                            - Reporte generado para fines académicos
                        </div>
                    `
                }
            },
            data: {
                categorias,
                fechaInicio,
                fechaFin,
                fechaGeneracion: new Date().toLocaleDateString('es-CR')
            }
        });

        const carpeta = path.join(__dirname, '../reports');

        if (!fs.existsSync(carpeta)) {
            fs.mkdirSync(carpeta, { recursive: true });
        }

        const archivo = `reporte_ventas_${fechaInicio}_${fechaFin}.pdf`;

        fs.writeFileSync(
            path.join(carpeta, archivo),
            resultado.content
        );

        console.log(`PDF generado: ${archivo}`);

        return archivo;

    } catch (error) {
        console.error('Error al generar PDF:', error.message);
        throw error;
    }
}

module.exports = { generarPDF };
