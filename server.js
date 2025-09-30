// server.js
const express = require("express");
const cors = require("cors");
const { connect } = require("./app/utils/mongodb.util");
const config = require("./app/config");
const ContactService = require("./app/services/contact.service");

const app = express();
app.use(cors());
app.use(express.json());

async function start() {
  try {
    const client = await connect();
    const contactService = new ContactService(client);

    // mount routes
    const contactRouter = require("./app/routes/contact.routes")(contactService);
    app.use("/api/contacts", contactRouter);

    // 404 handler for undefined routes (the requirement said return 404 "Resource not found")
    app.use((req, res) => {
      res.status(404).send({ message: "Resource not found" });
    });

    // global error handler
    app.use((err, req, res, next) => {
      console.error(err);
      res.status(500).send({ message: err.message || "Internal server error" });
    });

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
  }
}

start();
