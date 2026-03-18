require("dotenv").config();


const express = require("express")
const app = express();
const port = process.env.PORT


app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date()}`);
    next();
});


app.get('/', (req, res) => {
    res.send("Hey")
});


app.post('/echo', (req, res) => {
    res.json({echo: req.body});
});


app.get ('/search', (req, res) => {
   const id = req.query.id;
   console.log(id);
   res.send(id);
});



app.listen(port, () => {
    console.log("Port listening on port 3000");
});
