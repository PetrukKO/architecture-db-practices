const db = require("./db.js");

//manage teas
async function createTea(name, price, description, country) {
  const tea = await db.query(
    "INSERT INTO teas_test (name, price, description, country) VALUES ($1, $2, $3, $4)",
    [name, price, description, country],
  );
  return tea;
}

//manage countries
async function createCountry(name) {
  const country = await db.query("INSERT INTO countries (name) VALUES ($1)", [
    name,
  ]);
  return country;
}

async function getData() {
  const data = await db.query(
    "WITH teas AS (SELECT t.id, t.name, t.price, t.description, t.country_id FROM teas_test t), countries AS (SELECT c.id, c.name FROM countries c WHERE c.id IN (SELECT country_id FROM teas)) SELECT (SELECT json_agg(teas) FROM teas) AS teas_data, (SELECT json_agg(countries) FROM countries) AS countries_data",
  );
  return data;
}

module.exports = { createTea, createCountry, getData };
