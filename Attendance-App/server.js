const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.use("/auth", require("./routes/auth"));
app.use("/attendance", require("./routes/attendance"));
app.use("/admin", require("./routes/admin"));

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});