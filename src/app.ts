import express from "express";
import cors from "cors";
import studentRouter from "./modules/student.route";

const app = express();

app.use(express.json());
app.use(cors());

app.use(studentRouter);

export default app;
