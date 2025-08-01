import express from 'express';
import employeeRoutes from './routes/employeeRoutes.js';
const app =  express();

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});


app.use(express.json());
app.use('/employees', employeeRoutes);
app.listen(3000, ()=>{
    console.log("Server started")
})