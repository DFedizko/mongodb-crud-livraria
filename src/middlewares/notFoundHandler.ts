import { NotFound } from "@/errors/NotFound";
import type { Request, Response, NextFunction } from "express";

// biome-ignore lint/correctness/noUnusedFunctionParameters: <not used just here>
export const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
	const notFoundError = new NotFound();
	
	return next(notFoundError);
}
