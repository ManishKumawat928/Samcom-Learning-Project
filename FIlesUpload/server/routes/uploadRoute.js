import express from "express";
const uploadRouter = express.Router();
import fs from "fs";
import fileModel from "../models/file.js";
import multer from "multer";

// The disk storage engine gives you full control on storing files to disk.

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let uploadFolder = "./upload";
    if (
      file.fieldname === "file" ||
      file.fieldname === "files" ||
      file.fieldname === "files" ||
      file.fieldname === "profile" ||
      file.fieldname === "documents"
    ) {
      uploadFolder = `${uploadFolder}/${file.fieldname}`;
    }
    if (!fs.existsSync(uploadFolder)) {
      fs.mkdirSync(uploadFolder, { recursive: true });
    }

    cb(null, uploadFolder);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + " - " + file.originalname);
  },
});

// File type validation
// const fileFilter = (req, file, cb) => {
//   const allowedTypes = [
//     "image/png",
//     "image/jpeg",
//     "image/jpg",
//     "application/pdf",
//   ];

//   if (allowedTypes.includes(file.mimetype)) {
//     cb(null, true);
//   } else {
//     cb(new Error("Invalid file type."), false);
//   }
// };

const upload = multer({
  storage: storage,
  // fileFilter: fileFilter,
});

// Upload a single file per request.
uploadRouter.post("/upload", upload.single("file"), async (req, res) => {
  const startTime = Date.now();
  console.log("Upload started at:", new Date());

  if (!req.file) {
    return res.send("No files were uploaded");
  }

  const newFile = new fileModel({
    filename: req.file.filename,
    originalname: req.file.originalname,
  });
  await newFile.save();

  const endTime = Date.now();
  console.log("Upload finished at:", new Date());
  console.log(`Upload Time: ${(endTime - startTime) / 1000} seconds`);

  res.send(`File uploaded successfully`);
});

// Upload multiple files for the same field name.
uploadRouter.post("/multiple", upload.array("files", 12), (req, res) => {
  const startTime = Date.now();
  console.log("Upload started at:", new Date());

  if (!req.files) {
    console.log("No files were uploaded");
    return;
  }
  // loop through all the files and save them
  req.files.forEach((file) => {
    const newFile = new fileModel({
      filename: file.filename,
      originalname: file.originalname,
    });
    newFile.save();
    const endTime = Date.now();
    console.log("Upload finished at:", new Date());
    console.log(`Upload Time: ${(endTime - startTime) / 1000} seconds`);
  });
  res.send("Files uploaded successfully");
  console.log(req.files);
});

// Upload multiple files with different field names."

uploadRouter.post(
  "/fields",
  upload.fields([
    { name: "profile", maxCount: 1 },
    { name: "documents", maxCount: 5 },
  ]),
  (req, res) => {
    if (!req.files) {
      res.send("No files were uploaded");
      return;
    }

    // console.log(req.files);

    // console.log(Object.values(req.files));    // =  array ke andar ki values ko console karega
    console.log(Object.values(req.files).flat()); // =  nested array ko single array me flat kar deta hai

    const filesinArray = Object.values(req.files).flat();
    // Save filenames to database
    filesinArray.forEach((file) => {
      const newFile = new fileModel({
        filename: file.filename,
        originalname: file.originalname,
      });
      newFile.save();
    });

    res.send("Field's Files uploaded successfully");
  }
);

export default uploadRouter;
