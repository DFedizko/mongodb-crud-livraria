import { Schema, Types, model } from "mongoose";

export interface IBook {
    _id: Types.ObjectId;
    title: string;
    publisher: string;
    author: Types.ObjectId;
    pages?: number;
}

const bookSchema = new Schema<IBook>(
    {
        _id: { type: Types.ObjectId },
        title: { 
            type: String, 
            required: [true, "The book title is required."]
        },
        publisher: { 
            type: String,
            required: [true, "The publisher of the book is required."],
            enum: { 
                values: ["Casa do Código", "Alura"],
                message: "The publisher {VALUE} informed that this is not an allowed value."
            },
        },
        author: { 
            type: Schema.Types.ObjectId,
            required: [true, "The author of the book is required."],
            ref: "Author",
        },
        pages: { 
            type: Number,
            validate: {
                validator: (value) => {
                    return value >= 10 && value <= 5000;
                },
                message: "The number {VALUE} of pages should be between 10 and 5000."
            }
        },
    },
    { versionKey: false },
);

export const BookModel = model("Book", bookSchema);
