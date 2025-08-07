const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());

// Configuración de almacenamiento
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

app.post("/upload", upload.single("file"), (req, res) => {
  res.json({
    message: "Archivo subido correctamente",
    filename: req.file.filename,
    path: req.file.path,
  });
});

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.listen(3001, () => console.log("Servidor en http://localhost:3001"));
