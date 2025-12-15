import type { Response } from "express";

export class BaseError extends Error {
	constructor(
		public message?: string,
		public status: number = 500,
	) {
		super();
		this.message = message ?? "Internal Error";
		this.status = status;
	}
	
	public sendResponse(res: Response) {
		return res.status(this.status).send({ 
			message: this.message,
			status: this.status,
		});
	}
}
