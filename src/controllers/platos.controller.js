const menuBistro = [
    { id: 1, nombre: "Ceviche Clásico", precio: 35.00, categoria: "Marinos" },
    { id: 2, nombre: "Lomo Saltado", precio: 42.00, categoria: "Criollos" }
];

const obtenerMenu = async (req, res) => {
    try {
        res.status(200).json({ exito: true, data: menuBistro });
    } catch (error) {
        res.status(500).json({ exito: false, msg: "Error de servidor" });
    }
};

module.exports = { obtenerMenu };
