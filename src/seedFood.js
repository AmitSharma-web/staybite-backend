import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Food from "./models/food.model.js";

dotenv.config();

const foodData = [
    // 1. Punjab Da Tadka
    {
        name: "Butter Chicken",
        price: 350,
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
        type: "Non-Veg",
        category: "Dinner",
        restaurantName: "Punjab Da Tadka",
        phone: "9876543210",
        location: "Sector 17, Chandigarh",
        description: "Rich and creamy butter chicken cooked in traditional clay pot style.",
    },
    {
        name: "Amritsari Kulcha",
        price: 120,
        image: "https://images.unsplash.com/photo-1626074353765-5e7daccdbbc5?auto=format&fit=crop&w=800&q=80",
        type: "Veg",
        category: "Lunch",
        restaurantName: "Punjab Da Tadka",
        phone: "9876543210",
        location: "Sector 17, Chandigarh",
        description: "Crispy stuffed kulcha served with spicy chole and butter.",
    },
    {
        name: "Sarson Da Saag",
        price: 200,
        image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=800&q=80",
        type: "Veg",
        category: "Lunch",
        restaurantName: "Punjab Da Tadka",
        phone: "9876543210",
        location: "Sector 17, Chandigarh",
        description: "Authentic mustard greens cooked with spices and served with makki di roti.",
    },

    // 2. South Taste
    {
        name: "Masala Dosa",
        price: 150,
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
        type: "Veg",
        category: "Breakfast",
        restaurantName: "South Taste",
        phone: "9123456789",
        location: "Indiranagar, Bangalore",
        description: "Crispy rice crepe filled with spiced potato mash, served with chutney and sambar.",
    },
    {
        name: "Idli Sambar",
        price: 80,
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
        type: "Veg",
        category: "Breakfast",
        restaurantName: "South Taste",
        phone: "9123456789",
        location: "Indiranagar, Bangalore",
        description: "Steamed fluffy rice cakes served with hot tangy sambar.",
    },
    {
        name: "Chicken Chettinad",
        price: 280,
        image: "https://images.unsplash.com/photo-1563345851-9dc5514f7b65?auto=format&fit=crop&w=800&q=80",
        type: "Non-Veg",
        category: "Dinner",
        restaurantName: "South Taste",
        phone: "9123456789",
        location: "Indiranagar, Bangalore",
        description: "Spicy and aromatic chicken curry made with roasted spices.",
    },

    // 3. Spice Villa
    {
        name: "Paneer Tikka",
        price: 220,
        image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80",
        type: "Veg",
        category: "Snacks",
        restaurantName: "Spice Villa",
        phone: "9988776655",
        location: "Civil Lines, Jaipur",
        description: "Marinated cottage cheese cubes grilled to perfection.",
    },
    {
        name: "Hyderabadi Biryani",
        price: 300,
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
        type: "Non-Veg",
        category: "Dinner",
        restaurantName: "Spice Villa",
        phone: "9988776655",
        location: "Civil Lines, Jaipur",
        description: "Fragrant basmati rice cooked with marinated meat and saffron.",
    },
    {
        name: "Gulab Jamun",
        price: 100,
        image: "https://images.unsplash.com/photo-1541283030368-2a8ebba07a82?auto=format&fit=crop&w=800&q=80", // generic sweet
        type: "Veg",
        category: "Snacks",
        restaurantName: "Spice Villa",
        phone: "9988776655",
        location: "Civil Lines, Jaipur",
        description: "Soft milk solids dumplings dipped in sugar syrup.",
    },

    // 4. Burger Point
    {
        name: "Veggie Supreme Burger",
        price: 189,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
        type: "Veg",
        category: "Lunch",
        restaurantName: "Burger Point",
        phone: "8877665544",
        location: "Connaught Place, Delhi",
        description: "Loaded with fresh veggies and a crispy patty with secret sauce.",
    },
    {
        name: "Chicken Whopper",
        price: 249,
        image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=800&q=80",
        type: "Non-Veg",
        category: "Lunch",
        restaurantName: "Burger Point",
        phone: "8877665544",
        location: "Connaught Place, Delhi",
        description: "Juicy chicken patty topped with cheese and jalapenos.",
    },
    {
        name: "French Fries",
        price: 99,
        image: "https://images.unsplash.com/photo-1573080496987-a199f8cd4054?auto=format&fit=crop&w=800&q=80",
        type: "Veg",
        category: "Snacks",
        restaurantName: "Burger Point",
        phone: "8877665544",
        location: "Connaught Place, Delhi",
        description: "Crispy golden fries salted to perfection.",
    },

    // 5. Pizza Haven
    {
        name: "Margherita Pizza",
        price: 299,
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
        type: "Veg",
        category: "Dinner",
        restaurantName: "Pizza Haven",
        phone: "7766554433",
        location: "Koramangala, Bangalore",
        description: "Classic tomato sauce, fresh mozzarella, and basil.",
    },
    {
        name: "Pepperoni Pizza",
        price: 399,
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80",
        type: "Non-Veg",
        category: "Dinner",
        restaurantName: "Pizza Haven",
        phone: "7766554433",
        location: "Koramangala, Bangalore",
        description: "Loaded with pepperoni slices and extra cheese.",
    },

    // 6. Healthy Bites
    {
        name: "Greek Salad",
        price: 210,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
        type: "Veg",
        category: "Lunch",
        restaurantName: "Healthy Bites",
        phone: "6655443322",
        location: "Bandra, Mumbai",
        description: "Fresh cucumbers, tomatoes, olives, and fetal cheese.",
    },
    {
        name: "Fresh Fruit Bowl",
        price: 180,
        image: "https://images.unsplash.com/photo-1519996529931-28324d1a630e?auto=format&fit=crop&w=800&q=80",
        type: "Veg",
        category: "Breakfast",
        restaurantName: "Healthy Bites",
        phone: "6655443322",
        location: "Bandra, Mumbai",
        description: "Seasonal fresh fruits cut and served chilled.",
    },
];

const seedDB = async () => {
    try {
        await connectDB();

        // Clear existing data
        await Food.deleteMany({});
        console.log("Cleared existing food items...");

        // Insert new data
        await Food.insertMany(foodData);
        console.log("Added new food items with restaurant details!");

        process.exit();
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seedDB();
