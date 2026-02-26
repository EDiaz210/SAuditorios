import mongoose, { Schema, model } from 'mongoose';

const auditorioSchema = new Schema({
    cedula: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    ubicacion: {
        type: String,
        trim: true
    },
    capacidad: {
        type: Number,
        required: true,
        min: 1
    },
    descripcion: {
        type: String,
        trim: true
    }
}, {
    timestamps: true
});

export default model('Auditorio', auditorioSchema);
