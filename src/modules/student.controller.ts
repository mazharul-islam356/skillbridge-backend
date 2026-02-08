import { RequestHandler } from "express";
import { prisma } from "../lib/prisma";

const register: RequestHandler = async (req, res) => {
  const payload = req.body;

  const student = await prisma.student.create({
    data: payload,
  });

  res.send({ message: "Register succesfully", data: student });
};

export const studentController = {
  register,
};
