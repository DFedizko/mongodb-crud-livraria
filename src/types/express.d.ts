import type { Query } from "mongoose";

declare global {
	namespace Express {
		interface Request {
			findPromise: ReturnType<typeof Query>;
		}
	}
}
