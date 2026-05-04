import express from "express";
import multer from "multer";
import path from "path";
import cors from "cors";
import { fileURLToPath } from "url";

const app = express();
const PORT = 5000;

// Fix __dirname issue in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===========================
// Multer Storage Configuration
// ===========================

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");  // Save in uploads folder
  },
  filename: function (req, file, cb) {
    const uniqueName =
      Date.now() + "-" + file.originalname.replace(/\s+/g, "_");
    cb(null, uniqueName);
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

// ===========================
// Resume Upload Route
// ===========================

app.post("/upload-resume", upload.single("resume"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  console.log("File uploaded:", req.file);

  res.json({
    message: "Resume uploaded successfully",
    filePath: req.file.path,
  });
});

// ===========================
// Notification stub route
// ===========================

app.post("/notify", (req, res) => {
  const { type, to, message } = req.body;
  console.log(`Sending ${type} notification to ${to}: ${message}`);
  // In a real app you'd integrate with an email/SMS provider here.
  res.json({ status: "queued" });
});

// ===========================
// Serve Uploaded Files
// ===========================

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ===========================
// Start Server
// ===========================

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});