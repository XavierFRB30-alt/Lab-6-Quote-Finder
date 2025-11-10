import express from 'express';
import mysql, { setMaxParserCache } from 'mysql2/promise';

const app = express();

app.set('view engine', 'ejs');
app.use(express.static('public'));

//for Express to get values using POST method
app.use(express.urlencoded({ extended: true }));

//setting up database connection pool
const pool = mysql.createPool({
    host: "ctgplw90pifdso61.cbetxkdyhwsb.us-east-1.rds.amazonaws.com",
    user: "mc5j0o0sfqv0ot8d",
    password: "royi7kd02uxlvap7",
    database: "bjrtzy03p6ngav5s",
    connectionLimit: 10,
    waitForConnections: true
});

/* Routes ------------------------------------------------------*/
app.get('/', async (req, res) => {
    let sql = ` SELECT authorId, firstName, lastName
                FROM authors
                ORDER BY lastname`;
    const[rows] = await pool.query(sql);
    // console.log("rows from /:"); console.log(rows);
    res.render('home.ejs', {rows});
});

app.get('/searchByKeyword', async(req, res) => {
    let keyword = req.query.keyword;
    let sql =      `SELECT authorId, firstName, lastName, quote
                    FROM authors
                    NATURAL JOIN quotes
                    WHERE quote LIKE ?`
    let sqlParams = [`%${keyword}%`];
    const [rows] = await pool.query(sql, sqlParams);
    // console.log("rows from /searchByKeyword:"); console.log(rows);
    res.render('results.ejs', {rows});
});
app.get('searchByCategory', async (req, res) => {
    let category = req.query.category;
    let sql =  `SELECT * FROM quotes WHERE category = ?`;
    let sqlParams = [category];
    const [rows] = await pool.query(sql, sqlParams);
    console.log("rows from /searchByAuthor:"); console.log(rows);
    // res.render('category.ejs', {rows});
});

app.get('/searchByAuthor', async (req, res) => {
    // console.log("res from /searchByAuthor:"); console.log(res);
    let id = req.query.authorId;
    let sql = `SELECT * FROM quotes WHERE authorId = ?`;
    let sqlParams = [id];
    const[rows] = await pool.query(sql, sqlParams);
    // console.log("rows from /searchByAuthor:"); console.log(rows);
    res.render('author.ejs', {rows});
});

/* Admin Stuff -------------------------------------------------*/
//Displays form to add a new author
//uses the GET method
//This displays the page when you enter into .../addAuthor
app.get('/addAuthor', (req, res) => {
    // console.log("res from /addAuthor app.get:"); console.log(res);
    res.render('addAuthor.ejs');
});

//Stores author data into the database
//uses the POST method
//This implements the page, note the e
//This is what happens when the form sends the query
app.post('/addAuthor', async (req, res) => {
    // console.log("res from /:addAuthor"); console.log(res);
    let firstName = req.body.fn;//body is used for the POST method
    let lastName = req.body.ln;
    let dob = req.body.dob;
    let dod = req.body.dod;
    let sex = req.body.sex;
    let profession = req.body.prof;
    let country = req.body.country;
    let portrait = req.body.portrait;
    let biography = req.body.bio;
    //fn refers to the fn attribute on relevant html tags
    let sql = `INSERT INTO authors
                (firstName, lastName, dob, dod, sex, profession, country, portrait, biography)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;//This is to prevent sql injection
    let sqlParams = [firstName, lastName, dob, dod, sex, profession, country, portrait, biography];
    const [rows] = await pool.query(sql, sqlParams);
    // console.log("rows from /addAuthor app.post:"); console.log(rows);
    res.render('addAuthor.ejs');
});

//Display form to add new quote
app.get('/addQuote', async(req, res) => {
    // console.log("res from /:addQuote" app.get:); console.log(res);
    const [authors] = await pool.query('SELECT * FROM authors ORDER BY lastName')
    const [categorys] = await pool.query('SELECT DISTINCT category FROM quotes ORDER BY category')
    res.render('addQuote.ejs', {authors, categorys});
});
app.post('/addQuote', async (req, res) => {
    // console.log("res from /:addAuthor"); console.log(res);
    let quote = req.body.quote;
    // let author = req.body.author;
    let category = req.body.category;
    // console.log(category);
    let sql = `INSERT INTO quotes
                (quote, category)
                VALUES (?, ?)`;
    let sqlParams = [quote, category];
    const [rows] = await pool.query(sql, sqlParams);
    // console.log("rows from /addQuote app.post:"); console.log(rows);
    res.render('addQuote.ejs');
});


app.get("/dbTest", async (req, res) => {
    try {
        const [rows] = await pool.query("SELECT CURDATE()");
        res.send(rows);
    } catch (err) {
        console.error("Database error:", err);
        res.status(500).send("Database error!");
    }
});//dbTest

app.listen(3000, () => {
    console.log("Express server running")
})