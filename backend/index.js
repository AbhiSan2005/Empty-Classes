const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const classroomRoutes = require('./routes');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('Timetable API is running'));
app.use('/api/classrooms', classroomRoutes);

const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;