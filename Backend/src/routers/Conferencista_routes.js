import express from 'express';
import {
    obtenerConferencistas,
    obtenerConferencista,
    crearConferencista,
    actualizarConferencista,
    eliminarConferencista
} from '../controllers/Conferencista_controller.js';

const router = express.Router();

router.get('/', obtenerConferencistas);
router.get('/:id', obtenerConferencista);
router.post('/', crearConferencista);
router.put('/:id', actualizarConferencista);
router.delete('/:id', eliminarConferencista);

export default router;
