import { Router } from "express";
import { itemController } from "../controllers/itemController.js";

const router = Router();

router.route("/")
  .get(itemController.getItems)
  .post(itemController.createItem);

router.route("/:id")
  .get(itemController.getItemById)
  .put(itemController.updateItem)
  .delete(itemController.deleteItem);

export default router;
