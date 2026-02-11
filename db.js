const mysql = require('mysql2/promise');
const dotenv = require('dotenv').config();


const poll = mysql.createPool({
    host:process.env.HOS,
    user:process.env.USER,
    password:process.env.PASSWORD,
    database:process.env.DATABASE
})

module.exports = poll;