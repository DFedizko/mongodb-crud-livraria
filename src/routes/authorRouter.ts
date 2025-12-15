import express from "express";
import { AuthorController } from "@/controllers/AuthorController";
import { paginator } from "@/middlewares/paginator";

export const authorRouter = express.Router();

authorRouter
	.get("/authors", AuthorController.getAuthors, paginator)
	.get("/authors/:id", AuthorController.getAuthorById)
	.post("/authors", AuthorController.createAuthor)
	.patch("/authors/:id", AuthorController.updateAuthorById)
	.delete("/authors/:id", AuthorController.deleteAuthorById);
