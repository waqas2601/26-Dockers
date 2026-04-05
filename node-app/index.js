const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Waqas",
      age: 20,
    },
    {
      id: 2,
      name: "Ahmad",
      age: 21,
    },
    {
      id: 3,
      name: "Khan",
      age: 23,
    },
    {
      id: 4,
      name: "Shah",
      age: 24,
    },
  ]);
});
app.listen(5000, () => {
  console.log("app is running on 5000 port");
});
