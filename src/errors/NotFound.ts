import { BaseError } from "./BaseError";

export class NotFound extends BaseError {
	constructor(public message: string = "Route not found.") {
		super(message, 404);
	}
}
