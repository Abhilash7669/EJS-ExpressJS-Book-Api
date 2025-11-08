import { Router } from "express";
import {
  contactViewController,
  homeViewController,
} from "../controller/view.controller.js";

const viewRoute = Router();

viewRoute.get("/", homeViewController);
viewRoute.get("/add-book", contactViewController);

export default viewRoute;
