import mongoose, { Schema, model } from 'mongoose';

const conferecistaSchema = new Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    apellido: {
        type: String,
        required: true,
        trim: true
    },
    cedula: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    genero: {
        type: String,
        enum: ['Masculino', 'Femenino', 'Otro'],
        default: 'Otro'
    },
    ciudad: {
        type: String,
        trim: true
    },
    direccion: {
        type: String,
        trim: true
    },
    fecha_nacimiento: {
        type: Date
    },
    telefono: {
        type: String,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    empresa: {
        type: String,
        trim: true
    }
}, {
    timestamps: true
});

export default model('Conferencista', conferecistaSchema);
