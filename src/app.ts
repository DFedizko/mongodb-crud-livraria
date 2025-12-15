import express from "express";
import { connectToDB } from "@/config/dbConnect";
import { routes } from "@/routes/index";
import { errorHandler } from "@/middlewares/errorHandler";
import { notFoundHandler } from "./middlewares/notFoundHandler";

const PORT = 3000;
const app = express();

connectToDB();

app.use(express.json());

routes(app);

app.use(errorHandler);
app.use(notFoundHandler);

app.listen(PORT, () => {
    console.log(`🔥 Server running on http://localhost:${PORT}`);
});
