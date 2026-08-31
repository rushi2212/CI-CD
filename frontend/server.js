const express = require("express");

const app = express();
const PORT = 3000;


const BACKEND_URL =
    process.env.BACKEND_URL || "http://localhost:5000";

app.use(express.json());


app.get("/", (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Contact Form</title>
        </head>


        <body>

            <h2>Contact Form</h2>

            <form id="form">

                <input id="name" placeholder="Name" required><br><br>
                <input id="email" type="email" placeholder="Email" required><br><br>

                <textarea id="message" placeholder="Message" required></textarea><br><br>
                <button type="submit">Submit</button>
            </form>

            <p id="result"></p>

            <script>
                document.getElementById("form").addEventListener("submit", async (event) => {
                    event.preventDefault();


                    const data = {
                        name: document.getElementById("name").value,
                        email: document.getElementById("email").value,
                        message: document.getElementById("message").value
                    };


                    try {
                        const response = await fetch("/submit", {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify(data)
                        });


                        const result = await response.json();
                        document.getElementById("result").textContent = result.message;

                    } catch (error) {
                        document.getElementById("result").textContent =
                            "Unable to connect to backend";
                    }

                });
            </script>
        </body>
        </html>
    `);
});

app.post("/submit", async (req, res) => {

    try {

        const response = await fetch(`${BACKEND_URL}/submit`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(req.body)
        });


        const data = await response.json();

        res.json(data);

    } catch (error) {
        console.log(error);


        res.status(500).json({
            message: "Backend is not available"
        });
        
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Frontend running on port ${PORT}`);
});