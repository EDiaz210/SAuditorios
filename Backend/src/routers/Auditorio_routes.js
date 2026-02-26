import express from 'express';
import {
    obtenerAuditorios,
    obtenerAuditorio,
    crearAuditorio,
    actualizarAuditorio,
    eliminarAuditorio
} from '../controllers/Auditorio_controller.js';

const router = express.Router();

router.get('/', obtenerAuditorios);
router.get('/:id', obtenerAuditorio);
router.post('/', crearAuditorio);
router.put('/:id', actualizarAuditorio);
router.delete('/:id', eliminarAuditorio);

export default router;
