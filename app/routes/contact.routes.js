// app/routes/contact.routes.js
const express = require("express");

module.exports = (contactService) => {
  const router = express.Router();
  const controller = require("../controllers/contact.controller")(contactService);

  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get("/favorite", controller.findAllFavorite);
  router.delete("/", controller.deleteAll);

  router.get("/:id", controller.findOne);
  router.put("/:id", controller.update);
  router.delete("/:id", controller.delete);

  return router;
};
