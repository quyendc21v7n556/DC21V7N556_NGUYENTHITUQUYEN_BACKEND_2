// Controller xử lý logic cho Contact

exports.create = (req, res) => {
    res.send({ message: "Create new contact" });
  };
  
  exports.findAll = (req, res) => {
    res.send({ message: "Get all contacts" });
  };
  
  exports.deleteAll = (req, res) => {
    res.send({ message: "Delete all contacts" });
  };
  
  exports.findOne = (req, res) => {
    res.send({ message: `Get contact with id=${req.params.id}` });
  };
  
  exports.update = (req, res) => {
    res.send({ message: `Update contact with id=${req.params.id}` });
  };
  
  exports.delete = (req, res) => {
    res.send({ message: `Delete contact with id=${req.params.id}` });
  };
  
  exports.findAllFavorite = (req, res) => {
    res.send({ message: "Get all favorite contacts" });
  };
  