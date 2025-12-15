import { WrongRequest } from "./WrongRequest";
import type mongoose from "mongoose";

export class ValidationError extends WrongRequest {
	constructor(error: mongoose.Error.ValidationError) {
		const errorMessages = Object.values(error.errors)
			.map(err => err.message)
			.join("; ");

		super(`The following errors were found: ${errorMessages}`);
	}
}
