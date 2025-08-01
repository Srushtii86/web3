import mysql from "mysql2"

const connection = mysql.createConnection({
    host : 'localhost',
    user : 'root',
    password : 'n3u3da!',
    database : 'pega'
})

connection.connect((err) =>{
    if(err){
        throw err;
    }
    console.log("Connection Created");
})

export default connection;