import type { Request, Response, NextFunction } from "express";
import { BookModel } from "@/models/Book";
import { AuthorModel } from "@/models";
import { NotFound } from "@/errors/NotFound";
import type { Types } from "mongoose";

export class BookController {
    public static async getBooks(req: Request, _: Response, next: NextFunction) {
        const findPromise = BookModel.find();
        
        req.findPromise = findPromise;

        next();
    }

    public static async getBooksByFilters(req: Request, _: Response, next: NextFunction) {
        try {
            const search = await BookController.filterQuery(
                req.query as Record<string, string>,
                next
            );
            
            req.findPromise = BookModel.find(search).populate("author");

            next();
        } catch (error) {
            return next(error);
        }
    }

    public static async getBookById(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;

            const book = await BookModel.findById(id);

            if (!book) {
                return next(new NotFound("Book ID not found."));
            }

            return res.status(200).json(book);
        } catch (error) {
            return next(error);
        }
    }

    public static async createBook(req: Request, res: Response, next: NextFunction) {
        try {
            const newBook = req.body;

            const authorFound = await AuthorModel.findById(newBook.author);
            const fullBook = { ...newBook, author: { ...authorFound } };
            const createdBook = await BookModel.create(fullBook);

            return res
                .status(201)
                .json({ message: "Book successfully created.", book: createdBook });
        } catch (error) {
            return next(error);
        }
    }

    public static async updateBookById(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;

            const updatedBook = req.body;
            const book = await BookModel.findByIdAndUpdate(id, updatedBook);

            if (!book) {
                return next(new NotFound("Book ID not found."));
            }

            return res.status(200).json({
                message: "Book updated successfully.",
            });
        } catch (error) {
            return next(error);
        }
    }

    public static async deleteBookById(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;

            const book = await BookModel.findByIdAndDelete(id);
            if (!book) {
                return next(new NotFound("Book ID not found."));
            }

            return res.status(204);
        } catch (error) {
            return next(error);
        }
    }

    private static async filterQuery(query: Record<string, string>, next?: NextFunction) {
        const { publisher, title, minPages, maxPages, authorName } = query;

        const search: { 
            publisher?: { $regex?: string, $options?: string }, 
            title?: { $regex?: string, $options?: string },
            pages?: { $gte?: number, $lte?: number };
            author?: Types.ObjectId;
        } = {};

        if (publisher) search.publisher = { $regex: String(publisher), $options: "i" };
        if (title) search.title = { $regex: String(title), $options: "i" };

        if (minPages || maxPages) search.pages = {};
        
        if (minPages) search.pages = { ...search.pages, $gte: Number(minPages) };
        if (maxPages) search.pages = { ...search.pages, $lte: Number(maxPages) };

        if (authorName) {
            const author = await AuthorModel.findOne(
                { name: { $regex: authorName, $options: "i" } }
            );

            if (!author && next) {
                next(new NotFound("Author not found by the name."));
            }

            const authorId = author?._id;
            search.author = authorId;
        }

        return search;
    }
}
