
import Connect from "../models/employeeModel.js";

export const getAllEmployees = async (req, res) => {
    try {
        const results = await new Promise((resolve, reject) => {
            Connect.getAll((error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result); // FIXED: should resolve result, not results
                }
            });
        });

        console.log(results);
        res.status(200).json(results);
    } catch (err) {
        console.log('DB Error: ', err.message);
        res.status(500).json({ error: 'DB Error' });
    }
};


export const createEmployee = (req, res) => {
    const newEmployee = {
        name: req.body.name,
        email: req.body.email
    };

    console.log("Incoming employee data : ", newEmployee);

    Connect.create(newEmployee, (error, result) => {
        if (error) {
            console.log('DB Error ', error.message);
            return res.status(501).json({ error: 'Failed to insert Employee' });
        }

        console.log("Employee Inserted successfully");
        res.status(201).json({
            message: 'Employee inserted successfully'
        });
    });
};


export default {getAllEmployees, createEmployee}