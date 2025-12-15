import express from "express";
import { BookController } from "@/controllers/BookController";
import { paginator } from "@/middlewares/paginator";

export const bookRouter = express.Router();

bookRouter
	.get("/books", BookController.getBooks, paginator)
	.get("/books/search", BookController.getBooksByFilters, paginator)
	.get("/books/:id", BookController.getBookById)
	.post("/books", BookController.createBook)
	.patch("/books/:id", BookController.updateBookById)
	.delete("/books/:id", BookController.deleteBookById);
