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

const upload = multer({
  storage,
  limits: { fileSize: 1024 * 1024 * 5 }, // máximo 5MB
  fileFilter: (req, file, cb) => {
    const allowed = ["image/png", "image/jpeg"];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Tipo de archivo no permitido"));
    }
  },
});

app.post("/upload", upload.single("file"), (req, res) => {
  res.json({
    message: "Archivo subido correctamente",
    filename: req.file.filename,
    path: req.file.path,
  });
});

app.use("/uploads", express.static(path.join(__dirname, "uploads")));


const errorsMiddleware = (err, req, res, next) => {
  if (err) {
    res.status(400).json({ error: err.message });
  }
};
app.use(errorsMiddleware);


app.listen(3001, () => console.log("Servidor en http://localhost:3001"));
