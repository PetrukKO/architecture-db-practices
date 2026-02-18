const { Router } = require("express");
const { getData } = require("./services.js");
const teasRouter = Router();
const countriesRouter = Router();

teasRouter.get("/teas", async (req, res) => {
  const data = await getData();
  return res.json(data);
});

module.exports = { teasRouter, countriesRouter };
