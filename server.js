const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/libraryapp");

const userRoutes = require("./routes/userRoutes");
const bookRoutes = require("./routes/bookRoutes");

app.use("/api/users", userRoutes);
app.use("/api/books", bookRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
