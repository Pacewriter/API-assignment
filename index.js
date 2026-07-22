import express from "express";
import bodyParser from "body-parser";
import axios from "axios";
import env from "dotenv";

const app = express();
const port = 3000;
env.config();

const Your_API_Key = process.env.Your_API_Key;
const API_URL = process.env.API_URL;
const token = process.env.TOKEN;

//const place = req.body.placeName

// ?q=CityName&appid
app.use(express.static("public"));


app.set ("view engine", "ejs");
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));


let journal = [];

app.use((req, res, next) =>{
    console.log(req.method, req.url);
    next();
});

app.get("/admin", (req, res) => {
  const userToken = req.query.token;
  if (userToken == token){
    res.send("Welcome to admin page");
  }else{
    res.status(401).send("401 Unauthorized");
  }
});

app.get("/api/journal", (req, res) => {
  res.json(journal);
});

app.post("/api/journal", (req, res) => {
  const newJournal = req.body;

  journal.push(newJournal);
  res.json(newJournal)
});

app.get("/", async(req, res) => {
  try {
    const response =  await axios.get(API_URL+"?q=London&appid="+Your_API_Key);
    const result = response.data;
    console.log(result);
    res.render("index.ejs", {data: result});
  } catch (error) {
    console.error("Failed to make request:", error.message);
    res.render("index.ejs", {
      error: "Nothing here to see",
    });
  }
}); 


app.post("/submit", async (req, res) => {
  const placeName = req.body.placeName;
  try {
    const response =  await axios.get(API_URL+"?q="+placeName+"&appid="+Your_API_Key);
    const result = response.data;
    console.log(result);
    res.render("index.ejs", {data: result});
  } catch (error) {
    console.error("Failed to make request:", error.message);
    res.render("index.ejs", {
      error: "Nothing here to see",
    });
  }

});







app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});