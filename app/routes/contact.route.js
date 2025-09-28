const express = require("express");
const contacts = require("../controllers/contact.controller");

const router = express.Router();

// Tạo liên hệ mới
router.post("/", contacts.create);

// Lấy tất cả liên hệ
router.get("/", contacts.findAll);

// Xóa tất cả liên hệ
router.delete("/", contacts.deleteAll);

// Lấy các liên hệ yêu thích
router.get("/favorite", contacts.findAllFavorite);

// Lấy 1 liên hệ theo id
router.get("/:id", contacts.findOne);

// Cập nhật liên hệ theo id
router.put("/:id", contacts.update);

// Xóa liên hệ theo id
router.delete("/:id", contacts.delete);

module.exports = router;
