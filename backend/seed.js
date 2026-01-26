const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const connectDB = require('./connectDB');
const Report = require('./model');

dotenv.config();

const seedData = async () => {
    try {
        await connectDB();

        const jsonPath = path.join(__dirname, 'empty_classrooms.json');
        const fileData = fs.readFileSync(jsonPath, 'utf-8');
        const jsonContent = JSON.parse(fileData);
        
        await Report.deleteMany({});
        await Report.create({
            data: jsonContent
        });
        
        await mongoose.connection.close();
        process.exit();

    } catch (error) {
        console.error('Error with data seeding:', error);
        process.exit(1);
    }
};

seedData();