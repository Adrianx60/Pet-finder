import express from "express";
import userRoutes from "./routes/userRoutes";
import petRoutes from "./routes/petRoutes";
import reportRoutes from "./routes/reportRoutes";

const app = express();
app.use(express.json());

app.use("/users", userRoutes);
app.use("/pets", petRoutes);
app.use("/reports", reportRoutes);

export default app;
