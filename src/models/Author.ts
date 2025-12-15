import { Schema, Types, model } from "mongoose";

export interface IAuthor {
    _id: Types.ObjectId;
    name: string;
    nationality?: string;
}

export const authorSchema = new Schema<IAuthor>(
    {
        _id: { type: Types.ObjectId },
        name: { 
            type: String, 
            required: [true, "The author's name is required."],
        },
        nationality: { type: String },
    },
    { versionKey: false },
);

export const AuthorModel = model("Author", authorSchema);
