import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import PG from "./models/pg.model.js";
import Room from "./models/room.model.js";
import Food from "./models/food.model.js";

dotenv.config();

const pgData = [
    {
        name: "Green Villa PG",
        city: "Pune",
        rent: "₹6,000",
        price: 6000,
        type: "Boys",
        images: [
            "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&w=800"
        ],
        description: "A serene villa-style PG surrounded by lush greenery, offering a peaceful living experience with modern amenities and home-cooked meals.",
        features: ["Wi-Fi", "AC", "Meals Included", "Laundry", "Power Backup", "CCTV"],
        reviews: ["Great place to stay, very clean!", "Food quality is amazing.", "Loved the garden area."],
        rating: 4.6,
    },
    {
        name: "Skyline PG",
        city: "Bangalore",
        rent: "₹8,500",
        price: 8500,
        type: "Girls",
        images: [
            "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/3797991/pexels-photo-3797991.jpeg?auto=compress&w=800"
        ],
        description: "Premium girls PG in the heart of Bangalore with stunning rooftop views, high-speed internet, and 24/7 security for a safe and comfortable lifestyle.",
        features: ["Wi-Fi", "AC", "Gym", "Rooftop Lounge", "24/7 Security", "Housekeeping"],
        reviews: ["Best PG in Bangalore!", "Very safe for girls.", "Rooftop is the highlight."],
        rating: 4.8,
    },
    {
        name: "Metro Homes PG",
        city: "Delhi",
        rent: "₹7,200",
        price: 7200,
        type: "Co-Living",
        images: [
            "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/1743227/pexels-photo-1743227.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2635038/pexels-photo-2635038.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2029731/pexels-photo-2029731.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&w=800"
        ],
        description: "Modern co-living space near Metro stations with community events, coworking zones, and a vibrant social atmosphere perfect for young professionals.",
        features: ["Co-Working Space", "Community Events", "Smart Lock", "Wi-Fi", "Meals", "Parking"],
        reviews: ["Amazing community feel!", "Perfect for remote workers.", "Metro is just 2 mins away."],
        rating: 4.5,
    },
    {
        name: "Comfort Nest PG",
        city: "Hyderabad",
        rent: "₹6,800",
        price: 6800,
        type: "Boys",
        images: [
            "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/3209045/pexels-photo-3209045.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2631746/pexels-photo-2631746.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2082087/pexels-photo-2082087.jpeg?auto=compress&w=800"
        ],
        description: "Spacious and well-maintained boys PG with attached bathrooms, study rooms, and a homely environment that feels just like home.",
        features: ["Attached Bathroom", "Study Room", "Wi-Fi", "Power Backup", "Meals", "Gym"],
        reviews: ["Very homely feeling.", "Study room is a great addition.", "Affordable and clean."],
        rating: 4.4,
    },
    {
        name: "Urban Oasis PG",
        city: "Mumbai",
        rent: "₹9,500",
        price: 9500,
        type: "Girls",
        images: [
            "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2440471/pexels-photo-2440471.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/3935333/pexels-photo-3935333.jpeg?auto=compress&w=800"
        ],
        description: "Luxurious girls PG in South Mumbai with sea-facing rooms, spa access, and a premium lifestyle experience at an unbeatable price.",
        features: ["Sea View", "Spa", "AC", "Meals", "Wi-Fi", "Yoga Studio", "24/7 Security"],
        reviews: ["Feels like a boutique hotel!", "The sea view is breathtaking.", "Worth every penny."],
        rating: 4.9,
    },
    {
        name: "Zenith Co-Living",
        city: "Gurgaon",
        rent: "₹8,000",
        price: 8000,
        type: "Co-Living",
        images: [
            "https://images.pexels.com/photos/2029694/pexels-photo-2029694.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/3144580/pexels-photo-3144580.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2079234/pexels-photo-2079234.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&w=800"
        ],
        description: "Premium co-living space in Cyber City with gaming zones, movie rooms, and an entrepreneurial community of like-minded residents.",
        features: ["Gaming Zone", "Movie Room", "Gym", "Co-Working", "Wi-Fi", "Chef-Cooked Meals"],
        reviews: ["Gaming zone is lit!", "Amazing networking opportunities.", "Modern interiors."],
        rating: 4.7,
    },
    {
        name: "Heritage Stay PG",
        city: "Jaipur",
        rent: "₹5,500",
        price: 5500,
        type: "Boys",
        images: [
            "https://images.pexels.com/photos/2462015/pexels-photo-2462015.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/1571459/pexels-photo-1571459.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2049422/pexels-photo-2049422.jpeg?auto=compress&w=800"
        ],
        description: "A Rajasthani-themed PG with traditional architecture blended with modern comfort, offering an authentic cultural living experience.",
        features: ["Traditional Decor", "Courtyard", "Wi-Fi", "Meals", "Laundry", "Power Backup"],
        reviews: ["Beautiful traditional architecture!", "Best value for money.", "Feels like rajasthani hospitality."],
        rating: 4.3,
    },
    {
        name: "Elite Tower PG",
        city: "Chennai",
        rent: "₹7,800",
        price: 7800,
        type: "Girls",
        images: [
            "https://images.pexels.com/photos/3209049/pexels-photo-3209049.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2029722/pexels-photo-2029722.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/1571461/pexels-photo-1571461.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&w=800"
        ],
        description: "High-rise girls PG in OMR with panoramic city views, swimming pool access, and a professional environment ideal for IT professionals.",
        features: ["Swimming Pool", "AC", "Gym", "Parking", "Wi-Fi", "Food Court", "24/7 Security"],
        reviews: ["Pool is amazing after office!", "Super clean and maintained.", "Great location for IT hub."],
        rating: 4.6,
    },
];

const roomData = [
    {
        name: "Single Sharing Room",
        price: "₹6,000 / month",
        numericPrice: 6000,
        images: [
            "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/262048/pexels-photo-262048.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/279719/pexels-photo-279719.jpeg?auto=compress&w=800"
        ],
        features: ["Single Bed", "Free Wi-Fi", "Study Table", "Wardrobe", "Attached Bathroom"],
        type: "Single",
        description: "Private single room with a dedicated study area, high-speed internet, and all essentials for a comfortable solo stay.",
        rating: 4.5,
        city: "Pune",
    },
    {
        name: "Double Sharing Room",
        price: "₹5,000 / month",
        numericPrice: 5000,
        images: [
            "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/237371/pexels-photo-237371.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2029731/pexels-photo-2029731.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&w=800"
        ],
        features: ["2 Beds", "Attached Bathroom", "Wi-Fi", "Cupboard", "Air Cooler"],
        type: "Double",
        description: "Spacious double sharing room designed for comfort with separate sleeping zones, ample storage, and natural lighting.",
        rating: 4.3,
        city: "Bangalore",
    },
    {
        name: "Triple Sharing Room",
        price: "₹4,000 / month",
        numericPrice: 4000,
        images: [
            "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2082087/pexels-photo-2082087.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/3797991/pexels-photo-3797991.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&w=800"
        ],
        features: ["3 Beds", "Cupboard", "24/7 Water", "Common Bathroom", "Balcony"],
        type: "Triple",
        description: "Budget-friendly triple sharing room with a balcony, clean interiors, and all basic amenities included.",
        rating: 4.1,
        city: "Delhi",
    },
    {
        name: "AC Deluxe Room",
        price: "₹9,000 / month",
        numericPrice: 9000,
        images: [
            "https://images.pexels.com/photos/1743231/pexels-photo-1743231.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&w=800"
        ],
        features: ["AC", "Attached Bathroom", "Food Included", "Smart TV", "Mini Fridge"],
        type: "Deluxe",
        description: "Premium air-conditioned deluxe room with smart TV, mini fridge, and gourmet meals included — the ultimate comfort experience.",
        rating: 4.8,
        city: "Mumbai",
    },
    {
        name: "Studio Apartment",
        price: "₹12,000 / month",
        numericPrice: 12000,
        images: [
            "https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2631746/pexels-photo-2631746.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/3144580/pexels-photo-3144580.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2440471/pexels-photo-2440471.jpeg?auto=compress&w=800"
        ],
        features: ["Kitchenette", "AC", "En-Suite Bath", "Workstation", "Washing Machine"],
        type: "Studio",
        description: "Fully furnished studio apartment with a private kitchenette and workstation, ideal for professionals who value privacy and independence.",
        rating: 4.9,
        city: "Gurgaon",
    },
    {
        name: "Premium Bunk Room",
        price: "₹3,500 / month",
        numericPrice: 3500,
        images: [
            "https://images.pexels.com/photos/2029694/pexels-photo-2029694.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2079234/pexels-photo-2079234.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/3935333/pexels-photo-3935333.jpeg?auto=compress&w=800"
        ],
        features: ["Bunk Beds", "Locker", "Reading Light", "Wi-Fi", "Common Area"],
        type: "Bunk",
        description: "Modern hostel-style bunk room with privacy curtains, individual lockers, and a vibrant common area for socializing.",
        rating: 4.2,
        city: "Hyderabad",
    },
    {
        name: "Executive Suite",
        price: "₹15,000 / month",
        numericPrice: 15000,
        images: [
            "https://images.pexels.com/photos/2462015/pexels-photo-2462015.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/3209045/pexels-photo-3209045.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/2029722/pexels-photo-2029722.jpeg?auto=compress&w=800"
        ],
        features: ["King Bed", "Living Area", "AC", "Balcony", "Room Service", "Concierge"],
        type: "Executive",
        description: "Lavish executive suite with a separate living area, private balcony, concierge service, and hotel-grade amenities.",
        rating: 5.0,
        city: "Chennai",
    },
    {
        name: "Cozy Window Room",
        price: "₹5,500 / month",
        numericPrice: 5500,
        images: [
            "https://images.pexels.com/photos/2049422/pexels-photo-2049422.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&w=800",
            "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&w=800"
        ],
        features: ["Bay Window", "Single Bed", "Wi-Fi", "Study Desk", "Garden View"],
        type: "Standard",
        description: "Charming room with a beautiful bay window overlooking the garden, perfect for those who love natural light and a calming atmosphere.",
        rating: 4.4,
        city: "Jaipur",
    },
];

const foodData = [
    {
        name: "Veg Thali",
        price: 150,
        image: "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&w=800",
        description: "Complete meal with Roti, Sabzi, Rice, Dal",
        category: "Lunch",
        type: "Veg",
    },
    {
        name: "Chicken Biryani",
        price: 250,
        image: "https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&w=800",
        description: "Aromatic basmati rice with tender chicken chunks",
        category: "Dinner",
        type: "Non-Veg",
    },
    {
        name: "Paneer Butter Masala",
        price: 200,
        image: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&w=800",
        description: "Rich creamy paneer gravy",
        category: "Dinner",
        type: "Veg",
    },
    {
        name: "Aloo Paratha",
        price: 80,
        image: "https://images.pexels.com/photos/1117862/pexels-photo-1117862.jpeg?auto=compress&w=800",
        description: "Stuffed potato paratha with curd",
        category: "Breakfast",
        type: "Veg",
    },
    {
        name: "Masala Dosa",
        price: 100,
        image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&w=800",
        description: "Stuffed potato dosa with chutney",
        category: "Breakfast",
        type: "Veg",
    },
];

const seedData = async () => {
    try {
        await connectDB();

        await PG.deleteMany();
        await Room.deleteMany();
        await Food.deleteMany();

        await PG.insertMany(pgData);
        await Room.insertMany(roomData);
        await Food.insertMany(foodData);

        console.log("✅ Data Seeded Successfully — 8 PGs, 8 Rooms, 5 Foods");
        process.exit();
    } catch (error) {
        console.error("Error seeding data:", error);
        process.exit(1);
    }
};

seedData();
