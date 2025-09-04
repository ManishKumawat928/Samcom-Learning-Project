import express from "express";
import multer from "multer";
import fs from "fs";

const router = express.Router();
const upload = multer();

router.post("/upload", upload.single("file"), (req, res) => {
  const startTime = Date.now();
  console.log("Upload started at:", new Date());
  if (!req.file) {
    return res.status(400).send("No file uploaded.");
  }

  const writeStream = fs.createWriteStream(`./upload/${req.file.originalname}`);

  writeStream.write(req.file.buffer);
  writeStream.end();
  // console.log(req.file);

  writeStream.on("finish", () => {
    res.send("File uploaded successfully.");
  });

  const endTime = Date.now();
  console.log("Upload finished at:", new Date());
  console.log(`Upload Time: ${(endTime - startTime) / 1000} seconds`);

  writeStream.on("error", (err) => {
    console.error(err);
  });
});
export default router;
