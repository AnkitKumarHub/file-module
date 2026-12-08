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
      const ext = path.extname(file.originalname);
      cb(null, file.fieldname + "-" + raw.toString("hex") + ext);
    });
  },
});

//* Memory storage - Ram
// const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 1024 * 1024 * 2, //2mb
  },
  fileFilter:(req, file, cb)=>{
    const allowed = ["image/png", "image/jpeg", "application/pdf" ]
    if(allowed.includes(file.mimetype)){
        cb(null, true)
    } else{
        cb(new Error("File Type not supported"), false)
    }
  }
});

app.post("/upload", (req, res, next) => {
  upload.single("file")(req, res, (err) => {
    if (err?.code === "LIMIT_File_SIZE") {
      return res.send("File too large");
    }
    next();
  });
});

app.use("/api/auth", authRoute);
export default app;

//TODO: now i have here buffer so i need to convert Buffer -> image
