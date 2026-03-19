const express = require('express');
require('dotenv').config();
require("colors");
const app = express();
const cors = require('cors');
const PORT =process.env.PORT;
const connectDB = require('./config/db');

// Connect to the database
connectDB();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors("*"));

app.get('/',(req,res)=>{
    res.send("Welcome to the Task Manager API !");
});

app.use('/api/tasks',require('./routes/taskRoutes'));

app.listen(PORT,()=>console.log(`Server is running on port http://localhost:${PORT}`.cyan));
