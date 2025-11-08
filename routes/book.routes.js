import { Router } from "express";
import {
  postBookController,
  getBookController,
  getSingleBookController,
  deleteSingleBookController,
} from "../controller/book.controller.js";

const bookRoute = Router();

bookRoute.get("/", getBookController);
bookRoute.get("/:id", getSingleBookController);
bookRoute.post("/", postBookController);

bookRoute.delete("/:id", deleteSingleBookController);

export default bookRoute;
