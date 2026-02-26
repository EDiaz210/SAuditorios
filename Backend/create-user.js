import Usuario from './src/models/Usuario.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const crearUsuario = async () => {
    try {
        console.log('🔄 Conectando a MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI_LOCAL);
        console.log('✅ Conectado a MongoDB');
        
        // Verificar si el usuario ya existe
        const usuarioExistente = await Usuario.findOne({ email: 'admin@gmail.com' });
        if (usuarioExistente) {
            console.log('⚠️  El usuario admin@gmail.com ya existe');
            process.exit(0);
        }
        
        console.log('🔄 Creando usuario...');
        const usuario = new Usuario({
            email: 'admin@gmail.com',
            password: '123456',
            nombre: 'Administrador',
            rol: 'admin'
        });

        await usuario.save();
        console.log('✅ Usuario creado exitosamente');
        console.log('📧 Email: admin@gmail.com');
        console.log('🔐 Contraseña: 123456');
        console.log('👤 Rol: admin');
        console.log('\n🌐 Accede a: http://localhost:5173');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
};

crearUsuario();
