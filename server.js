 
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

// In-memory database
let entrenamientos = [];
let fotosProgreso = [];

// ==================== ROOT ENDPOINT ====================
app.get('/', (req, res) => {
    res.json({
        message: 'FitWoman API - Running Successfully',
        version: '1.0.0',
        endpoints: {
            entrenamientos: '/api/entrenamientos',
            fotos: '/api/fotos'
        }
    });
});

// ==================== ENTRENAMIENTOS CRUD ====================

// CREATE - Add new workout
app.post('/api/entrenamientos', (req, res) => {
    try {
        const { nombre, categoria, descripcion, duracionMinutos, grupoMuscular, notas } = req.body;

        if (!nombre || !categoria || !duracionMinutos || !grupoMuscular) {
            return res.status(400).json({ 
                error: 'Missing required fields',
                required: ['nombre', 'categoria', 'duracionMinutos', 'grupoMuscular']
            });
        }

        const newEntrenamiento = {
            id: uuidv4(),
            nombre,
            categoria,
            descripcion: descripcion || '',
            duracionMinutos: parseInt(duracionMinutos),
            grupoMuscular,
            notas: notas || '',
            fecha: new Date().toISOString()
        };

        entrenamientos.push(newEntrenamiento);

        res.status(201).json({
            success: true,
            message: 'Workout created successfully',
            data: newEntrenamiento
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
});

// READ - Get all workouts
app.get('/api/entrenamientos', (req, res) => {
    try {
        res.json({
            success: true,
            count: entrenamientos.length,
            data: entrenamientos
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
});

// READ - Get workout by ID
app.get('/api/entrenamientos/:id', (req, res) => {
    try {
        const { id } = req.params;
        const entrenamiento = entrenamientos.find(e => e.id === id);

        if (!entrenamiento) {
            return res.status(404).json({ 
                success: false,
                error: 'Workout not found' 
            });
        }

        res.json({
            success: true,
            data: entrenamiento
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
});

// UPDATE - Update workout
app.put('/api/entrenamientos/:id', (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, categoria, descripcion, duracionMinutos, grupoMuscular, notas } = req.body;

        const index = entrenamientos.findIndex(e => e.id === id);

        if (index === -1) {
            return res.status(404).json({ 
                success: false,
                error: 'Workout not found' 
            });
        }

        entrenamientos[index] = {
            ...entrenamientos[index],
            nombre: nombre || entrenamientos[index].nombre,
            categoria: categoria || entrenamientos[index].categoria,
            descripcion: descripcion !== undefined ? descripcion : entrenamientos[index].descripcion,
            duracionMinutos: duracionMinutos ? parseInt(duracionMinutos) : entrenamientos[index].duracionMinutos,
            grupoMuscular: grupoMuscular || entrenamientos[index].grupoMuscular,
            notas: notas !== undefined ? notas : entrenamientos[index].notas
        };

        res.json({
            success: true,
            message: 'Workout updated successfully',
            data: entrenamientos[index]
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
});

// DELETE - Delete workout
app.delete('/api/entrenamientos/:id', (req, res) => {
    try {
        const { id } = req.params;
        const index = entrenamientos.findIndex(e => e.id === id);

        if (index === -1) {
            return res.status(404).json({ 
                success: false,
                error: 'Workout not found' 
            });
        }

        const deleted = entrenamientos.splice(index, 1);

        res.json({
            success: true,
            message: 'Workout deleted successfully',
            data: deleted[0]
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
});

// ==================== FOTOS PROGRESO CRUD ====================

// CREATE - Add new progress photo
app.post('/api/fotos', (req, res) => {
    try {
        const { rutaImagen, mes, notas, peso, categoria } = req.body;

        if (!rutaImagen || !mes || !peso || !categoria) {
            return res.status(400).json({ 
                error: 'Missing required fields',
                required: ['rutaImagen', 'mes', 'peso', 'categoria']
            });
        }

        const newFoto = {
            id: uuidv4(),
            rutaImagen,
            mes,
            notas: notas || '',
            peso: parseFloat(peso),
            categoria,
            fechaTomada: new Date().toISOString()
        };

        fotosProgreso.push(newFoto);

        res.status(201).json({
            success: true,
            message: 'Progress photo created successfully',
            data: newFoto
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
});

// READ - Get all progress photos
app.get('/api/fotos', (req, res) => {
    try {
        res.json({
            success: true,
            count: fotosProgreso.length,
            data: fotosProgreso
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
});

// READ - Get photo by ID
app.get('/api/fotos/:id', (req, res) => {
    try {
        const { id } = req.params;
        const foto = fotosProgreso.find(f => f.id === id);

        if (!foto) {
            return res.status(404).json({ 
                success: false,
                error: 'Photo not found' 
            });
        }

        res.json({
            success: true,
            data: foto
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
});

// UPDATE - Update progress photo
app.put('/api/fotos/:id', (req, res) => {
    try {
        const { id } = req.params;
        const { rutaImagen, mes, notas, peso, categoria } = req.body;

        const index = fotosProgreso.findIndex(f => f.id === id);

        if (index === -1) {
            return res.status(404).json({ 
                success: false,
                error: 'Photo not found' 
            });
        }

        fotosProgreso[index] = {
            ...fotosProgreso[index],
            rutaImagen: rutaImagen || fotosProgreso[index].rutaImagen,
            mes: mes || fotosProgreso[index].mes,
            notas: notas !== undefined ? notas : fotosProgreso[index].notas,
            peso: peso ? parseFloat(peso) : fotosProgreso[index].peso,
            categoria: categoria || fotosProgreso[index].categoria
        };

        res.json({
            success: true,
            message: 'Photo updated successfully',
            data: fotosProgreso[index]
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
});

// DELETE - Delete progress photo
app.delete('/api/fotos/:id', (req, res) => {
    try {
        const { id } = req.params;
        const index = fotosProgreso.findIndex(f => f.id === id);

        if (index === -1) {
            return res.status(404).json({ 
                success: false,
                error: 'Photo not found' 
            });
        }

        const deleted = fotosProgreso.splice(index, 1);

        res.json({
            success: true,
            message: 'Photo deleted successfully',
            data: deleted[0]
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 FitWoman API running on port ${PORT}`);
    console.log(`📍 Access at: http://localhost:${PORT}`);
});