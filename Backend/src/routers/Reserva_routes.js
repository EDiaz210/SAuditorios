import express from 'express';
import {
    obtenerReservas,
    obtenerReserva,
    crearReserva,
    actualizarReserva,
    eliminarReserva
} from '../controllers/Reserva_controller.js';

const router = express.Router();

router.get('/', obtenerReservas);
router.get('/:id', obtenerReserva);
router.post('/', crearReserva);
router.put('/:id', actualizarReserva);
router.delete('/:id', eliminarReserva);

export default router;
