import { BaseError } from "./BaseError";

export class WrongRequest extends BaseError {
	constructor(
		public message: string = "One or more of the provided data is incorrect.",
	) {
		super(message, 400);
	}
}
