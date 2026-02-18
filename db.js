require("dotenv").config();
const PG_PASSWORD = process.env.PG_PASSWORD;
const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  port: 5432,
  database: "teas",
  password: `${PG_PASSWORD}`,
  host: "localhost",
});

module.exports = {
  query: (text, values) => {
    console.log(PG_PASSWORD);
    return pool.query(text, values);
  },
};
