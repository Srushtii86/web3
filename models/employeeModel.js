import connection from "../config/db.js";

const Connect = {
    getAll : (callback) =>{
        connection.query("SELECT * FROM employee", callback);
    },
    create : (data, callback)=>{
        connection.query("INSERT INTO employee SET ?", data, callback);
    }
}

export default Connect;