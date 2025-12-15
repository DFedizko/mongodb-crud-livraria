import type { NextFunction, Request, Response } from "express";
import { AuthorModel } from "@/models";
import { NotFound } from "@/errors/NotFound";

export class AuthorController {
    public static async getAuthors(req: Request, _: Response, next: NextFunction) {
        const findPromise = AuthorModel.find();
        
        req.findPromise = findPromise;

        next();
    }

    public static async getAuthorById(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;

            const author = await AuthorModel.findById(id);

            if (!author) {
                return next(new NotFound("Author ID not found."));
            }

            return res.status(200).json(author);
        } catch (error) {
            return next(error);
        }
    }

    public static async createAuthor(req: Request, res: Response, next: NextFunction) {
        try {
            const author = req.body;

            await AuthorModel.create(author);

            return res
                .status(201)
                .json({ message: "Author successfully created.", author });
        } catch (error) {
            return next(error);
        }
    }

    public static async updateAuthorById(
        req: Request,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const { id } = req.params;

            const updatedAuthor = req.body;

            const author = await AuthorModel.findByIdAndUpdate(id, updatedAuthor);
            if (!author) {
                return next(new NotFound("Author ID not found."));
            }

            return res.status(200).json({
                message: "Author updated successfully.",
            });
        } catch (error) {
            return next(error);
        }
    }

    public static async deleteAuthorById(
        req: Request,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const { id } = req.params;

            const author = await AuthorModel.findByIdAndDelete(id);

            if (!author) {
                return next(new NotFound("Author ID not found."));
            }

            return res.status(204);
        } catch (error) {
            return next(error);
        }
    }
}
