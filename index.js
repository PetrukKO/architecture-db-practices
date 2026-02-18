const express = require("express");
const app = express();
const { teasRouter, countriesRouter } = require("./routes.js");
const PORT = 3000;

app.use("/teas", teasRouter);
app.use("/countries", countriesRouter);

app.listen(PORT, () => {
  console.log("App started");
});
