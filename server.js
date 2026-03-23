const express = require("express");

const PORT = process.env.PORT || 3000;
const app = express();

app.use(express.json());

app.post("/log", (req, res) => {
  console.log("Received JSON body:", req.body);
  res.status(200).json({ message: "JSON received" });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON body" });
  }

  next(err);
});

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
