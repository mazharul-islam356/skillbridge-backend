import { Router } from "express";
import { studentController } from "./student.controller";

const studentRouter = Router();

studentRouter.post("/register", studentController.register);

export default studentRouter;
