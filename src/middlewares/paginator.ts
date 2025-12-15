import { NotFound } from "@/errors/NotFound";
import { WrongRequest } from "@/errors/WrongRequest";
import type { Request, Response, NextFunction } from "express";

export const paginator = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const limit = parseInt(req.query.limit as string ?? 5, 10);
		const page = parseInt(req.query.page as string ?? 1, 10);
		const ordering = req.query.ordering as string ?? "_id:-1";
	
		const [orderField, order] = ordering.split(":");
	
		if (limit < 1 || page < 1) {
			return next(new WrongRequest().sendResponse(res));
		}
		
		const findPromise = req.findPromise;

		const paginatedResult = await findPromise
			.sort({ [orderField]: order === "1" ? 1 : -1 })
			.skip((page - 1) * limit)
			.limit(limit)
			.exec();
		
		if (paginatedResult.length === 0) {
			return next(new NotFound("Result not found by the filters."));
		}

		return res.status(200).json(paginatedResult);
	} catch (error) {
		return next(error);
	}
}
