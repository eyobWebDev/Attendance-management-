import express from "express"
import cors from "cors"
import {
  notFoundHandler,
  errorHandler
} from "./middleware/error.middleware.js";
import attendanceRoutes from "./routes/attendance.routes.js";

const app = express()

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
    res.json({
        message: "server is runnig"
    })
})

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "API is healthy",
    timestamp: new Date().toISOString()
  });
});

app.use("/api/attendance", attendanceRoutes);

app.use(notFoundHandler);
app.use(errorHandler);
export default app;