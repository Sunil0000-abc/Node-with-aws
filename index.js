const express = require("express");
const db = require("./db");
const dotenv = require('dotenv').config();

const app = express();
app.use(express.json());




const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("hy from backend + mysql connexted");
});

app.get("/users", async (req, res) => {
  {
    try {
      const [row] = await db.query("SELECT * FROM users");
      res.json(row);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
});

app.post("/createuser", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const [result] = await db.query(
      "INSERT INTO users (name,email,password) VALUES(?,?,?)",
      [name, email, password],
    );
    res.status(201).json({
      message: "User created successfully",
      userId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });

  }
});

app.get('/post-with-user',async(req,res)=>{
  try {
    const [rows] = await db.query(`
       SELECT users.id, users.name, users.email, posts.title 
       FROM users
       LEFT JOIN posts ON users.id = posts.user_id
    `)

    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
})

app.listen(PORT, (req, res) => {
  console.log(`server is up running on port ${PORT}`);
});
