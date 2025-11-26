import express from "express";
import cors from "cors";

const app = express();
app.use(cors()); // allow frontend to access backend

app.get("/api/jokes", (req, res) => {
    const jokes = [
        { id: 1, title: "Atom Joke", content: "Why don't scientists trust atoms? Because they make up everything!" },
        { id: 2, title: "Math Joke", content: "Why did the math book look sad? Because it had too many problems." },
        { id: 3, title: "Pasta Joke", content: "What do you call fake spaghetti? An impasta!" },
        { id: 4, title: "Programmer Joke", content: "Why don’t programmers like nature? Too many bugs." },
        { id: 5, title: "Computer Joke", content: "Why did the computer go to the doctor? Because it had a virus." }
    ];

    res.json(jokes);
});

const port = 3000;
app.listen(port, () => console.log("Server running on port", port));
