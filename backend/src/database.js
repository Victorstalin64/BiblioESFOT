
import mongoose from 'mongoose';

const conectarDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Base de datos conectada correctamente');
    } catch (error) {
        console.error('Error al conectar con la base de datos:', error);
        throw error;
    }
};

export default conectarDB;
