require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require("./routes/auth");

const patientRoutes = require("./routes/patientRoutes");

const patientAashaDashboard = require("./routes/patientAsha");
const vitalRoutes = require("./routes/vitalRoutes");
const vaccinationRoutes = require("./routes/vaccinationRoutes");
const activityRoutes = require("./routes/activity")
const pregnancyRoutes = require("./routes/pregnancyRoutes");
const newbornRoutes = require("./routes/newbornRoutes");

const medicineRoutes = require("./routes/medicineRoutes");

const aiRoutes = require("./routes/aiRoutes")

const taskRoutes = require("./routes/tasks")
const visitRoutes = require("./routes/visitRoutes")
const dashboardRoutes = require("./routes/dashboardRoutes")


const app = express();

app.use((req, res, next) => {
  console.log(`📥 Incoming request: ${req.method} ${req.url}`);
  next();
});

// Connect DB
connectDB();

// CORS
// app.use(cors({
//   origin: "http://localhost:5173",
//   methods: ["GET", "POST", "PUT", "DELETE"],
//   credentials: true
// }));
// app.use(cors());

const allowedExactOrigins = new Set([
  "https://jeevanvriksha.vercel.app"
]);

const localhostRegex = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

app.use(cors({
  origin(origin, callback) {
    // Allow non-browser requests (like curl, Postman, or server-to-server) with no Origin header
    if (!origin) {
      return callback(null, true);
    }

    if (allowedExactOrigins.has(origin) || localhostRegex.test(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`Not allowed by CORS: ${origin}`));
  },
  credentials: true
}));

// app.use(cors({
//   origin: [
//     "http://localhost:5173",
//     "http://localhost:5174",
//     "https://jeevanvriksha.vercel.app"
//   ],
//   credentials: true
// }));

// Middleware
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Jeevan Vriksha Server is working");
});



// Auth routes
app.use("/api/auth", authRoutes);
app.use("/api/patients", patientRoutes);
// app.use("/api/patient", patientDashboard);
app.use("/api/patientAsha", patientAashaDashboard);

app.use("/api/vitals", vitalRoutes);
app.use("/api/vaccinations", vaccinationRoutes);
app.use("/api/dashboard", dashboardRoutes)
app.use("/api/activity", activityRoutes)

app.use("/api/pregnancy", pregnancyRoutes);
app.use("/api/newborn", newbornRoutes);

app.use("/api/medicine", medicineRoutes);

app.use("/api/alerts", require("./routes/alerts"))

app.use("/api/ai", aiRoutes)

app.use("/api/tasks", taskRoutes)

app.use("/api/visits",visitRoutes)
app.use("/api/dashboard",dashboardRoutes)

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});