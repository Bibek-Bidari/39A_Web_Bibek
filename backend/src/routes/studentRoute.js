import { Router } from "express";

import { getStudents, getStudentById, createStudent, updateStudent, deleteStudent } from "../controllers/studentController.js";
import { authorize} from "../middleware/authMiddleware.js";
const router = Router();

router.get("/", getStudents);
router.get("/:id", getStudentById);

router.post("/",authorize, createStudent);
router.put("/:id", authorize, updateStudent);

router.delete("/:id", authorize, deleteStudent);
export default router;