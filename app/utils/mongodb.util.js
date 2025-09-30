// app/utils/mongodb.util.js
const { MongoClient } = require("mongodb");
const config = require("../config");

let client;

async function connect() {
  if (!client) {
    client = new MongoClient(config.db.uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    await client.connect();
    console.log("Connected to MongoDB:", config.db.uri);
  }
  return client;
}

module.exports = { connect };
