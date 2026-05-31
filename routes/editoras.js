import { Router } from "express";
import {
  getEditoras,
  getEditora,
  getEditoraNome,
  getEditoraPais,
  postEditora,
  patchEditora,
  deleteEditora,
} from "../controller/editoras_controller.js";

const router = Router();

router.get("/", getEditoras);
router.get("/:id", getEditora);
router.get("/nome/:nome", getEditoraNome);
router.get("/pais/:pais", getEditoraPais);
router.post("/", postEditora);
router.patch("/:id", patchEditora);
router.delete("/:id", deleteEditora);

export default router;
