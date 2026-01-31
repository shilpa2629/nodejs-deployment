// const express = require("express");
// const mongoose = require("mongoose");
// require("dotenv").config();

// const app = express();
// app.use(express.json());

// // app.use("/api/register", require("./routes/authRoutes"));
// // server.js
// app.use("/api/auth",require("./routes/authRoutes"));

// mongoose.connect(process.env.MONGO_URI)
// .then(() => {
//     console.log("✅ MongoDB Connected");
//     console.log("👉 DB NAME:", mongoose.connection.name);
//     console.log("👉 DB HOST:", mongoose.connection.host);

//     app.listen(process.env.PORT, () => {
//         console.log(`🚀 Server running on port ${process.env.PORT}`);
//     });
// })
// .catch(err => {
//     console.error("❌ MongoDB Connection Error:", err);
// });


const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// Middleware
app.use(express.json());
// Routes
app.use("/api/auth",require("./routes/authRoutes"));

// Port Configuration (with fallback)
const PORT = process.env.PORT || 8000;

// Database & Server Start
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
    });
})
.catch(err => {
    console.error("❌ MongoDB Connection Error:", err);
});