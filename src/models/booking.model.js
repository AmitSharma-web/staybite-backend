import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        pg: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "PG",
        },
        room: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Room",
        },
        food: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Food",
        },
        bookingType: {
            type: String,
            enum: ["PG", "ROOM", "FOOD"],
            required: true,
        },
        status: {
            type: String,
            enum: ["PENDING", "CONFIRMED", "CANCELLED"],
            default: "PENDING",
        },
        amount: {
            type: Number,
            required: true,
        },
        checkIn: {
            type: Date,
        },
        checkOut: {
            type: Date,
        },
    },
    { timestamps: true }
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
