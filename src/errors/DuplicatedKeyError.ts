import { BaseError } from "./BaseError";

export class DuplicatedKeyError extends BaseError {
	// biome-ignore lint/suspicious/noExplicitAny: Deprecated error type from mongoose
	constructor(public error: any) {
		super(error?.errmsg ?? "Duplicated key.", 409);
	}
}
