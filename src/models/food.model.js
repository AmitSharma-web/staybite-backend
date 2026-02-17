import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        image: {
            type: String,
            required: true,
        },
        description: {
            type: String,
        },
        category: {
            type: String,
            enum: ["Breakfast", "Lunch", "Dinner", "Snacks", "Beverages"],
            default: "Lunch",
        },
        type: {
            type: String,
            enum: ["Veg", "Non-Veg"],
            required: true,
        },
        restaurantName: {
            type: String,
        },
        phone: {
            type: String,
        },
        location: {
            type: String,
        },
    },
    { timestamps: true }
);

const Food = mongoose.model("Food", foodSchema);

export default Food;
