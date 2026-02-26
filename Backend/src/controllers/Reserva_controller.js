import Reserva from '../models/Reserva.js';

// Obtener todas las reservas (con datos del conferencista y auditorio)
const obtenerReservas = async (req, res) => {
    try {
        const reservas = await Reserva.find()
            .populate('conferencista', 'nombre apellido email')
            .populate('auditorio', 'nombre ubicacion capacidad')
            .select('-__v');
        
        res.json({
            ok: true,
            reservas
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            message: 'Error al obtener reservas'
        });
    }
};

// Obtener una reserva por ID
const obtenerReserva = async (req, res) => {
    try {
        const { id } = req.params;
        const reserva = await Reserva.findById(id)
            .populate('conferencista', 'nombre apellido email')
            .populate('auditorio', 'nombre ubicacion capacidad')
            .select('-__v');
        
        if (!reserva) {
            return res.status(404).json({
                ok: false,
                message: 'Reserva no encontrada'
            });
        }
        
        res.json({
            ok: true,
            reserva
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            message: 'Error al obtener reserva'
        });
    }
};

// Crear una nueva reserva
const crearReserva = async (req, res) => {
    try {
        const { codigo, descripcion, conferencista, auditorio } = req.body;
        
        if (!codigo || !conferencista || !auditorio) {
            return res.status(400).json({
                ok: false,
                message: 'Faltan campos requeridos'
            });
        }

        // Verificar si el código ya existe
        const codigoExistente = await Reserva.findOne({ codigo });
        if (codigoExistente) {
            return res.status(400).json({
                ok: false,
                message: 'El código de reserva ya está registrado'
            });
        }

        const reserva = new Reserva({
            codigo,
            descripcion,
            conferencista,
            auditorio
        });

        await reserva.save();
        await reserva.populate('conferencista', 'nombre apellido email');
        await reserva.populate('auditorio', 'nombre ubicacion capacidad');

        res.status(201).json({
            ok: true,
            message: 'Reserva creada exitosamente',
            reserva
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            message: 'Error al crear reserva'
        });
    }
};

// Actualizar una reserva
const actualizarReserva = async (req, res) => {
    try {
        const { id } = req.params;
        const { codigo, descripcion, conferencista, auditorio, estado } = req.body;

        const reserva = await Reserva.findByIdAndUpdate(
            id,
            {
                codigo,
                descripcion,
                conferencista,
                auditorio,
                estado,
                updatedAt: Date.now()
            },
            { new: true, runValidators: true }
        ).populate('conferencista', 'nombre apellido email')
         .populate('auditorio', 'nombre ubicacion capacidad');

        if (!reserva) {
            return res.status(404).json({
                ok: false,
                message: 'Reserva no encontrada'
            });
        }

        res.json({
            ok: true,
            message: 'Reserva actualizada exitosamente',
            reserva
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            message: 'Error al actualizar reserva'
        });
    }
};

// Eliminar una reserva
const eliminarReserva = async (req, res) => {
    try {
        const { id } = req.params;
        
        const reserva = await Reserva.findByIdAndDelete(id);

        if (!reserva) {
            return res.status(404).json({
                ok: false,
                message: 'Reserva no encontrada'
            });
        }

        res.json({
            ok: true,
            message: 'Reserva eliminada exitosamente',
            reserva
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            ok: false,
            message: 'Error al eliminar reserva'
        });
    }
};

export { obtenerReservas, obtenerReserva, crearReserva, actualizarReserva, eliminarReserva };
