import express from "express"
import cors from "cors"
import khqrRoutes from "./routes/khqr.js"
import projectRoutes from "./routes/checklist.js"

const app = express()

// Allow cross-origin requests (so frontend can call backend)
app.use(cors())

// Parse JSON bodies
app.use(express.json())

// Routes
app.use("/api/khqr", khqrRoutes)
app.use("/api/projects", projectRoutes)
app.get("/test", (req, res) => res.send("✅ Server works"))
    
app.listen(3000, () => console.log("✅ Backend running on http://localhost:3000"))
