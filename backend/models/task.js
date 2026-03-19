const mongoose = require('mongoose');   
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const taskSchema = new mongoose.Schema({
    title: String,
    description: String,
    status: {
        type: String,
        enum: ['pending', 'ongoing', 'completed'],
        default: 'pending'
    },  
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        
    },
    deletedAt: {
        type: Date,
    }
}); 

module.exports = mongoose.model('Task', taskSchema);