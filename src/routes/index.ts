import type { Express } from "express";
import { bookRouter } from "@/routes/bookRouter";
import { authorRouter } from "@/routes/authorRouter";

export const routes = async (app: Express) => {
    app.route("/").get((_, res) => {
        return res.status(200).send("Node.js Course");
    });

    app.use(
        bookRouter, 
        authorRouter
    );
};
