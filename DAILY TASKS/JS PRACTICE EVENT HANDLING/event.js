const products = [
    "Laptop", "Smartphone", "Tablet", "Smartwatch",
    "Headphones", "Bluetooth Speaker", "Keyboard", "Mouse",
    "Monitor", "Printer", "USB Drive", "External Hard Drive",
    "SSD", "Power Bank", "Charger", "USB Cable",
    "Webcam", "Microphone", "Gaming Console", "Router",
    "Television", "Refrigerator", "Washing Machine", "Microwave",
    "Air Conditioner", "Ceiling Fan", "Room Heater", "Vacuum Cleaner",
    "Water Purifier", "Electric Kettle", "Coffee Maker", "Toaster",
    "Mixer Grinder", "Induction Cooktop", "Rice Cooker", "Air Fryer",
    "Dishwasher", "Iron", "Hair Dryer", "Hair Straightener",
    "Electric Toothbrush", "Trimmer", "Shampoo", "Conditioner",
    "Face Wash", "Moisturizer", "Sunscreen", "Face Serum",
    "Body Lotion", "Perfume", "Deodorant", "Lipstick",
    "Foundation", "Compact Powder", "Mascara", "Eyeliner",
    "Nail Polish", "Makeup Remover", "Face Mask", "Hand Cream",
    "Toothpaste", "Toothbrush", "Bath Soap", "Hand Wash",
    "Detergent", "Fabric Softener", "Dishwashing Liquid", "Floor Cleaner",
    "Toilet Cleaner", "Garbage Bags", "Paper Towels", "Bedsheet",
    "Pillow", "Blanket", "Curtains", "Table Lamp",
    "Wall Clock", "Water Bottle", "Lunch Box", "Coffee Mug",
    "Dinner Set", "Cookware Set", "Frying Pan", "Pressure Cooker",
    "Cutting Board", "Knife Set", "Storage Containers", "Backpack",
    "Handbag", "Wallet", "Sunglasses", "Wrist Watch",
    "T-Shirt", "Jeans", "Sneakers", "Formal Shoes",
    "Sandals", "Jacket"
];

let search = document.getElementById("search");
let div = document.getElementById("result");

function searchProduct() {

    let value = search.value.toLowerCase();

    div.innerHTML = "";

    if (value === "") {
        return;
    }

    for (let i = 0; i < products.length; i++) {

        if (products[i].toLowerCase().startsWith(value)) {

            div.innerHTML += `<p>${products[i]}</p>`;

        }
    }
}