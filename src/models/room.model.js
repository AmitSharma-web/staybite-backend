import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        price: {
            type: String,
            required: true,
        },
        numericPrice: {
            type: Number,
        },
        images: {
            type: [String],
            required: true,
        },
        features: {
            type: [String],
        },
        type: {
            type: String,
        },
        description: {
            type: String,
        },
        rating: {
            type: Number,
            default: 4.5,
        },
        city: {
            type: String,
        },
        location: {
            type: String,
        },
    },
    { timestamps: true }
);

const Room = mongoose.model("Room", roomSchema);

export default Room;
