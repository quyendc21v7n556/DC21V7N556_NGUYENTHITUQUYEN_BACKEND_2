// app/controllers/contact.controller.js
module.exports = (contactService) => {
  return {
    // Create
    create: async (req, res, next) => {
      if (!req.body?.name) {
        return res.status(400).send({ message: "Name can not be empty" });
      }
      try {
        const document = await contactService.create(req.body);
        return res.send(document);
      } catch (err) {
        return next(err);
      }
    },

    // Find all
    findAll: async (req, res, next) => {
      try {
        const documents = await contactService.find({});
        return res.send(documents);
      } catch (err) {
        return next(err);
      }
    },

    // Find one
    findOne: async (req, res, next) => {
      try {
        const document = await contactService.findById(req.params.id);
        if (!document) {
          return res.status(404).send({ message: "Not found contact with id " + req.params.id });
        }
        return res.send(document);
      } catch (err) {
        return next(err);
      }
    },

    // Update
    update: async (req, res, next) => {
      try {
        const document = await contactService.update(req.params.id, req.body);
        if (!document) {
          return res.status(404).send({ message: "Not found contact with id " + req.params.id });
        }
        return res.send({ message: "Contact updated successfully" });
      } catch (err) {
        return next(err);
      }
    },

    // Delete
    delete: async (req, res, next) => {
      try {
        const document = await contactService.delete(req.params.id);
        if (!document) {
          return res.status(404).send({ message: "Not found contact with id " + req.params.id });
        }
        return res.send({ message: "Contact deleted successfully" });
      } catch (err) {
        return next(err);
      }
    },

    // Find favorites
    findAllFavorite: async (req, res, next) => {
      try {
        const documents = await contactService.findFavorite();
        return res.send(documents);
      } catch (err) {
        return next(err);
      }
    },

    // Delete all
    deleteAll: async (req, res, next) => {
      try {
        const deletedCount = await contactService.deleteAll();
        return res.send({ message: `${deletedCount} contacts deleted successfully` });
      } catch (err) {
        return next(err);
      }
    },
  };
};
