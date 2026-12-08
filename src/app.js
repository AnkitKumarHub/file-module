import cookieParser from "cookie-parser";
import express from "express";
import authRoute from "./module/auth/auth.route.js";
import multer from "multer";
import ApiResponse from "./common/utils/api-response.js";
import crypto from "crypto";
import path from "path";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

//* Disk Storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "public/uploads");
    },
    filename: function (req, file, cb) {
        //unique FIleName for each file
        crypto.randomBytes(16, function (err, raw) {
            if (err) return cb(err);
            const ext = path.extname(file.originalname)
            cb(null, file.fieldname + "-" + raw.toString("hex") + ext);
        });
    },
});

//* Memory storage - Ram 
// const storage = multer.memoryStorage();

const upload = multer({ storage });

app.post("/upload", upload.fields([
    {name: "avatar", maxCount: 1},
    {name: "photos", maxCount: 1}
]), (req, res) => {
//   console.log(req.file);
  console.log(req.files);
//TODO: now i have here buffer so i need to convert Buffer -> image

  ApiResponse.ok(res, "File uploaded successfully!");
});

app.use("/api/auth", authRoute);

export default app;
