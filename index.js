const express=require("express");
const cors=require("cors");
const mysql2=require("mysql2");

const app=express();
app.use(cors());
app.use(express.json());

const con=mysql2.createConnection({
	host:"sql12.freesqldatabase.com",
	user:"sql12793333",
	password:"nBFPsld5r9",
	database:"sql12793333"
});

app.get("/shortform", (req, res) => {
  con.query("SELECT short_form FROM acronym ORDER BY RAND() LIMIT 1", (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json(result[0]);
  });
});

app.get("/fullform/:short", (req, res) => {
  const short = req.params.short;
  con.query("SELECT full_form FROM acronym WHERE short_form = ?", [short], (err, result) => {
    if (err || result.length === 0) return res.status(404).json({ error: "Not found" });
    res.json(result[0]);
  });
});

app.listen(9000,()=>{ console.log("ready to serve @ 9000")});
