import Conferencista from '../models/Conferencista.js';

// Obtener todos los conferencistas
const obtenerConferencistas = async (req, res) => {
    try {
        const conferencistas = await Conferencista.find().select('-__v');
        res.json({
            ok: true,
            conferencistas
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            message: 'Error al obtener conferencistas'
        });
    }
};

// Obtener un conferencista por ID
const obtenerConferencista = async (req, res) => {
    try {
        const { id } = req.params;
        const conferencista = await Conferencista.findById(id).select('-__v');
        
        if (!conferencista) {
            return res.status(404).json({
                ok: false,
                message: 'Conferencista no encontrado'
            });
        }
        
        res.json({
            ok: true,
            conferencista
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            message: 'Error al obtener conferencista'
        });
    }
};

// Crear un nuevo conferencista
const crearConferencista = async (req, res) => {
    try {
        const { nombre, apellido, cedula, genero, ciudad, direccion, fecha_nacimiento, telefono, email, empresa } = req.body;
        
        if (!nombre || !apellido || !cedula || !email) {
            return res.status(400).json({
                ok: false,
                message: 'Faltan campos requeridos'
            });
        }

        // Verificar si la cédula ya existe
        const cedulaExistente = await Conferencista.findOne({ cedula });
        if (cedulaExistente) {
            return res.status(400).json({
                ok: false,
                message: 'La cédula ya está registrada'
            });
        }

        const conferencista = new Conferencista({
            nombre,
            apellido,
            cedula,
            genero,
            ciudad,
            direccion,
            fecha_nacimiento,
            telefono,
            email,
            empresa
        });

        await conferencista.save();

        res.status(201).json({
            ok: true,
            message: 'Conferencista creado exitosamente',
            conferencista
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            message: 'Error al crear conferencista'
        });
    }
};

// Actualizar un conferencista
const actualizarConferencista = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, apellido, cedula, genero, ciudad, direccion, fecha_nacimiento, telefono, email, empresa } = req.body;

        const conferencista = await Conferencista.findByIdAndUpdate(
            id,
            {
                nombre,
                apellido,
                cedula,
                genero,
                ciudad,
                direccion,
                fecha_nacimiento,
                telefono,
                email,
                empresa,
                updatedAt: Date.now()
            },
            { new: true, runValidators: true }
        );

        if (!conferencista) {
            return res.status(404).json({
                ok: false,
                message: 'Conferencista no encontrado'
            });
        }

        res.json({
            ok: true,
            message: 'Conferencista actualizado exitosamente',
            conferencista
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            message: 'Error al actualizar conferencista'
        });
    }
};

// Eliminar un conferencista
const eliminarConferencista = async (req, res) => {
    try {
        const { id } = req.params;
        
        const conferencista = await Conferencista.findByIdAndDelete(id);

        if (!conferencista) {
            return res.status(404).json({
                ok: false,
                message: 'Conferencista no encontrado'
            });
        }

        res.json({
            ok: true,
            message: 'Conferencista eliminado exitosamente',
            conferencista
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            message: 'Error al eliminar conferencista'
        });
    }
};

export { obtenerConferencistas, obtenerConferencista, crearConferencista, actualizarConferencista, eliminarConferencista };
