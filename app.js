import express from "express";
import expressLayout from "express-ejs-layouts";
import v1Routes from "./routes/index.routes.js";
import connectToDatabase from "./database/mongodb.js";
import { MONGODB_URI } from "./config/env.config.js";
import { fileURLToPath } from "url";
import path from "path";
import viewRoute from "./routes/view.routes.js";

const app = express();
const PORT = 8080;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// tell expressjs we are setting view engine with ejs
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); // from current directory and the file where our views are stored

// Middlewares
// to be able to parse incoming json requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(expressLayout);
app.set("layout", "layout");

// middleware to serve static files eg. all files under public folder
app.use(express.static("public"));


// central routing
app.use("/api/v1", v1Routes);
app.use("/views", viewRoute);

app.listen(PORT, async () => {
  console.log(`Listening to PORT: ${PORT}`);
  await connectToDatabase(MONGODB_URI);
});
