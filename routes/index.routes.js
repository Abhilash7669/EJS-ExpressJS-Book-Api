import { Router } from "express";
import bookRoute from "./book.routes.js";

const v1Routes = Router();


// books
v1Routes.use("/book", bookRoute);


export default v1Routes;