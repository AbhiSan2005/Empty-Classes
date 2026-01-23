const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
    createdAt: { type: Date, default: Date.now },
    data: Object
});

module.exports = mongoose.model('Report', reportSchema, 'empty-classroom');