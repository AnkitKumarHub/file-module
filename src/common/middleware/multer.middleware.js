import multer from "multer";
import crypto from "crypto";
import path from "path";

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

const fileFilter = (req, file, cb) => {
  const allowed = ["image/png", "image/jpeg", "image/gif", "image/webp"];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("File Type not supported"), false);
  }
};

export const upload = multer({
  storage,
  limits: {
    fileSize: 1024 * 1024 * 5, //5mb
  },
  fileFilter: fileFilter,
});
