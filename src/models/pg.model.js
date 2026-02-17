import mongoose from "mongoose";

const pgSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        city: {
            type: String,
            required: true,
        },
        location: {
            type: String,
        },
        rent: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
        },
        type: {
            type: String,
            required: true,
        },
        images: {
            type: [String],
            required: true,
        },
        description: {
            type: String,
        },
        features: {
            type: [String],
        },
        reviews: {
            type: [String],
        },
        rating: {
            type: Number,
            default: 4.5,
        },
    },
    { timestamps: true }
);

const PG = mongoose.model("PG", pgSchema);

export default PG;
