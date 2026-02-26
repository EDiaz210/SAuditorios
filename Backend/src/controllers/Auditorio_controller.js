import Auditorio from '../models/Auditorio.js';

// Obtener todos los auditorios
const obtenerAuditorios = async (req, res) => {
    try {
        const auditorios = await Auditorio.find().select('-__v');
        res.json({
            ok: true,
            auditorios
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            message: 'Error al obtener auditorios'
        });
    }
};

// Obtener un auditorio por ID
const obtenerAuditorio = async (req, res) => {
    try {
        const { id } = req.params;
        const auditorio = await Auditorio.findById(id).select('-__v');
        
        if (!auditorio) {
            return res.status(404).json({
                ok: false,
                message: 'Auditorio no encontrado'
            });
        }
        
        res.json({
            ok: true,
            auditorio
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            message: 'Error al obtener auditorio'
        });
    }
};

// Crear un nuevo auditorio
const crearAuditorio = async (req, res) => {
    try {
        const { cedula, nombre, ubicacion, capacidad, descripcion } = req.body;
        
        if (!cedula || !nombre || capacidad === undefined) {
            return res.status(400).json({
                ok: false,
                message: 'Faltan campos requeridos'
            });
        }

        // Verificar si la cédula ya existe
        const cedulaExistente = await Auditorio.findOne({ cedula });
        if (cedulaExistente) {
            return res.status(400).json({
                ok: false,
                message: 'La cédula del auditorio ya está registrada'
            });
        }

        const auditorio = new Auditorio({
            cedula,
            nombre,
            ubicacion,
            capacidad: Number(capacidad),
            descripcion
        });

        await auditorio.save();

        res.status(201).json({
            ok: true,
            message: 'Auditorio creado exitosamente',
            auditorio
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            message: 'Error al crear auditorio'
        });
    }
};

// Actualizar un auditorio
const actualizarAuditorio = async (req, res) => {
    try {
        const { id } = req.params;
        const { cedula, nombre, ubicacion, capacidad, descripcion } = req.body;

        const auditorio = await Auditorio.findByIdAndUpdate(
            id,
            {
                cedula,
                nombre,
                ubicacion,
                capacidad: Number(capacidad),
                descripcion,
                updatedAt: Date.now()
            },
            { new: true, runValidators: true }
        );

        if (!auditorio) {
            return res.status(404).json({
                ok: false,
                message: 'Auditorio no encontrado'
            });
        }

        res.json({
            ok: true,
            message: 'Auditorio actualizado exitosamente',
            auditorio
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            message: 'Error al actualizar auditorio'
        });
    }
};

// Eliminar un auditorio
const eliminarAuditorio = async (req, res) => {
    try {
        const { id } = req.params;
        
        const auditorio = await Auditorio.findByIdAndDelete(id);

        if (!auditorio) {
            return res.status(404).json({
                ok: false,
                message: 'Auditorio no encontrado'
            });
        }

        res.json({
            ok: true,
            message: 'Auditorio eliminado exitosamente',
            auditorio
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            message: 'Error al eliminar auditorio'
        });
    }
};

export { obtenerAuditorios, obtenerAuditorio, crearAuditorio, actualizarAuditorio, eliminarAuditorio };
