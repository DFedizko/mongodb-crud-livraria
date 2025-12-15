import { BaseError } from "@/errors/BaseError";
import { DuplicatedKeyError } from "@/errors/DuplicatedKeyError";
import { NotFound } from "@/errors/NotFound";
import { ValidationError } from "@/errors/ValidationError";
import { WrongRequest } from "@/errors/WrongRequest";
import type { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";

export const errorHandler = (
    // biome-ignore lint/correctness/noUnusedFunctionParameters: unused just here
    error: Error, req: Request, res: Response, next: NextFunction
) => {
    if (error instanceof mongoose.Error.CastError) {
        return new WrongRequest().sendResponse(res);
    }

	if (error instanceof mongoose.Error.ValidationError) {
		return new ValidationError(error).sendResponse(res);
	}

    if (error instanceof NotFound) {
        return error.sendResponse(res);
    }

    // biome-ignore lint/suspicious/noExplicitAny: Deprecated error type from mongoose
    if ((error as any).code === 11000) {
        return new DuplicatedKeyError(error).sendResponse(res);
    }

    return new BaseError(error?.message).sendResponse(res);
};
