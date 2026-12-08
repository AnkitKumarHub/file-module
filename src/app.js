import cookieParser from "cookie-parser";
import express from "express";
import authRoute from "./module/auth/auth.route.js";
import multer from "multer";
import ApiResponse from "./common/utils/api-response.js";


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/auth", authRoute);
export default app;

//TODO: now i have here buffer so i need to convert Buffer -> image
