import mongoose, { Schema, model } from 'mongoose';

const reservaSchema = new Schema({
    codigo: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    descripcion: {
        type: String,
        trim: true
    },
    conferencista: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Conferencista',
        required: true
    },
    auditorio: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Auditorio',
        required: true
    },
    estado: {
        type: String,
        enum: ['pendiente', 'confirmada', 'cancelada'],
        default: 'pendiente'
    }
}, {
    timestamps: true
});

export default model('Reserva', reservaSchema);
