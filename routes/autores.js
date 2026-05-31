import { Router } from "express";
import {
    getAutores,
    getAutor,
    getAutorNome,
    getAutorNacionalidade,
    postAutor,
    patchAutor,
    deleteAutor
} from "../controller/autores_controller.js";


const router = Router();

router.get("/", getAutores);
router.get("/:id", getAutor);
router.get("/nome/:nome", getAutorNome);
router.get("/nacionalidade/:nacionalidade", getAutorNacionalidade);
router.post("/", postAutor);
router.patch("/:id", patchAutor);
router.delete("/:id", deleteAutor);

export default router;
