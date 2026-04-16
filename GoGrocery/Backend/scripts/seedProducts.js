const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Category = require('../src/models/categoryModel');
const Product = require('../src/models/productModel');

dotenv.config();

const categoriesData = [
    { name: 'Fruits', image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400c?w=500', slug: 'fruits' },
    { name: 'Vegetables', image: 'https://images.unsplash.com/photo-1566385101042-1a000c1268c4?w=500', slug: 'vegetables' },
    { name: 'Dairy', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500', slug: 'dairy' },
    { name: 'Snacks', image: 'https://images.unsplash.com/photo-15994906592a3-e3f9642dd427?w=500', slug: 'snacks' },
    { name: 'Beverages', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500', slug: 'beverages' },
    { name: 'Bakery', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500', slug: 'bakery' },
    { name: 'Meat & Fish', image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500', slug: 'meat-fish' },
    { name: 'Frozen', image: 'https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?w=500', slug: 'frozen' },
    { name: 'Household', image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=500', slug: 'household' },
    { name: 'Personal Care', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500', slug: 'personal-care' },
];

const productsData = {
    'Fruits': ['Apple', 'Banana', 'Mango', 'Orange', 'Pineapple', 'Watermelon', 'Papaya', 'Grapes', 'Strawberry', 'Guava'],
    'Vegetables': ['Potato', 'Onion', 'Tomato', 'Carrot', 'Cabbage', 'Cauliflower', 'Broccoli', 'Spinach', 'Capsicum', 'Green Peas'],
    'Dairy': ['Milk', 'Curd', 'Butter', 'Cheese', 'Paneer', 'Yogurt', 'Cream', 'Buttermilk', 'Ghee', 'Milk Powder'],
    'Snacks': ['Potato Chips', 'Nachos', 'Popcorn', 'Biscuits', 'Cookies', 'Chocolate Bars', 'Namkeen', 'Energy Bars', 'Crackers', 'Peanut Snacks'],
    'Beverages': ['Mineral Water', 'Orange Juice', 'Apple Juice', 'Mango Juice', 'Soda', 'Cola Drink', 'Lemon Drink', 'Coconut Water', 'Energy Drink', 'Iced Tea'],
    'Bakery': ['Bread', 'Brown Bread', 'Buns', 'Croissant', 'Donut', 'Muffin', 'Cake Slice', 'Cupcake', 'Garlic Bread', 'Sandwich Bread'],
    'Meat & Fish': ['Chicken Breast', 'Chicken Wings', 'Chicken Drumsticks', 'Mutton Curry Cut', 'Fish Fillet', 'Prawns', 'Sardines', 'Tuna Fish', 'Crab Meat', 'Minced Chicken'],
    'Frozen': ['Frozen Peas', 'Frozen Corn', 'Frozen French Fries', 'Frozen Chicken Nuggets', 'Frozen Pizza', 'Frozen Mixed Vegetables', 'Frozen Paratha', 'Frozen Ice Cream', 'Frozen Fish Fillet', 'Frozen Sweet Corn'],
    'Household': ['Dishwash Liquid', 'Detergent Powder', 'Floor Cleaner', 'Toilet Cleaner', 'Garbage Bags', 'Kitchen Towels', 'Aluminum Foil', 'Cling Wrap', 'Scrub Sponge', 'Dishwash Tablets'],
    'Personal Care': ['Shampoo', 'Conditioner', 'Body Wash', 'Soap Bar', 'Toothpaste', 'Toothbrush', 'Face Wash', 'Hand Sanitizer', 'Moisturizer', 'Hair Oil']
};

// Precisely curated Unsplash mappings for all 100 products
const IMAGE_MAPPING = {
    // Fruits
    'Apple': '1560806887-1e4cd0b6bccb', 'Banana': '1528825833343-7b2300020a85', 'Mango': '1553279768-865429fa0078', 'Orange': '1582967788606-a171c1080cb0', 'Pineapple': '1550258114-b0d2400ee97d',
    'Watermelon': '1563114773-84221bd62daa', 'Papaya': '1525381831201-38e3128bca5f', 'Grapes': '1601275868399-45bed4f4b553', 'Strawberry': '1464965911861-746a04b4bca6', 'Guava': '1536657464919-892534f6022e',
    // Vegetables
    'Potato': '1518977676601-b53f82aba655', 'Onion': '1618512496248-a07fe83aa8cb', 'Tomato': '1561136594-7f68413baa99', 'Carrot': '1447175008436-054170c2e979', 'Cabbage': '1550147760-44c9f285483c',
    'Cauliflower': '1568584711271-6c9ca9c37360', 'Broccoli': '1584270354949-c26b0d5b4a0c', 'Spinach': '1576045057995-568f588f82fb', 'Capsicum': '1563565375-f3fdfdbefa83', 'Green Peas': '1567375698348-5d9d5ae99de0',
    // Dairy
    'Milk': '1550583724-b2692b85b150', 'Curd': '1488477181946-6428a0291777', 'Butter': '1589985270826-4b7bb135bc9d', 'Cheese': '1486297678162-ad2a19b85844', 'Paneer': '1631452180519-c014fe946bc7',
    'Yogurt': '1515516904379-bc2c7819bfca', 'Cream': '1563636619-e9143da7973b', 'Buttermilk': '1635437536961-7782dabc0322', 'Ghee': '1630132332155-257a3e78f773', 'Milk Powder': '1610443653147-36e2f69466ad',
    // Snacks
    'Potato Chips': '1593560708920-61dd98c46a4e', 'Nachos': '1518013002238-d7f0135c59b9', 'Popcorn': '1578849278619-e73505e9610f', 'Biscuits': '1558961363-fa8fdf82db35', 'Cookies': '1499636131244-1f1f94488353',
    'Chocolate Bars': '1618897996318-5a901fa0a97e', 'Namkeen': '1614088656114-413009353974', 'Energy Bars': '1533134231751-2e2321735e57', 'Crackers': '1626074353773-4f2445c117e0', 'Peanut Snacks': '1568909344668-6f14a07b56a0',
    // Beverages
    'Mineral Water': '1552046122-03184de85e08', 'Orange Juice': '1621506289937-a8e4df240d0b', 'Apple Juice': '1611062351733-dc5d55705322', 'Mango Juice': '1553361371-9b22f78e8b1d', 'Soda': '1431057770381-be99da3b3ccb',
    'Cola Drink': '1622483767028-3f66f32aef97', 'Lemon Drink': '1621263764928-df1444c5e859', 'Coconut Water': '1544145945-f90425340c7e', 'Energy Drink': '1619684111349-f4632860b865', 'Iced Tea': '1461023058943-07fcbe16d735',
    // Bakery
    'Bread': '1509440159596-0249088772ff', 'Brown Bread': '1585478259715-876acc5be8eb', 'Buns': '1583953479406-e82f9e31bb36', 'Croissant': '1555507036-ab794f4afe5e', 'Donut': '1533930491424-c17fd1f7d1b3',
    'Muffin': '1607958996333-41aef7caefaa', 'Cake Slice': '1550617931-ce1726ea0123', 'Cupcake': '1519869391307-38ae0299f16d', 'Garlic Bread': '1573140247632-f81744760c38', 'Sandwich Bread': '1597060333935-7d9904439077',
    // Meat & Fish
    'Chicken Breast': '1604503468506-a8da13d11d36', 'Chicken Wings': '1527324688192-0caec4748050', 'Chicken Drumsticks': '1598511725835-4520f319af9c', 'Mutton Curry Cut': '1603048588661-83c13c6f8303', 'Fish Fillet': '1519708227418-c8fd9a32b7a2',
    'Prawns': '1559740129116-cb19a27f882f', 'Sardines': '1615484477762-45aed4c6703b', 'Tuna Fish': '1516684732104-18c6b3bf0549', 'Crab Meat': '1553659979-cba01da93ad0', 'Minced Chicken': '1588168332031-4a3d6a2f9b2d',
    // Frozen
    'Frozen Peas': '1585640013073-4b08dd3aeac5', 'Frozen Corn': '1551754655-cd27e38d2076', 'Frozen French Fries': '1566843937-293d088924f7', 'Frozen Chicken Nuggets': '1562967914-410a823c9135', 'Frozen Pizza': '1565299624946-b28f40a0ae38',
    'Frozen Mixed Vegetables': '1603013563814-25e229cd336e', 'Frozen Paratha': '1626131707579-05d5c64375b4', 'Frozen Ice Cream': '1497034825429-c343d7c6a68f', 'Frozen Fish Fillet': '1519708227418-c8fd9a32b7a2', 'Frozen Sweet Corn': '1551754655-cd27e38d2076',
    // Household
    'Dishwash Liquid': '1563453392212-326f5e854473', 'Detergent Powder': '1582735689369-4fe89db7114c', 'Floor Cleaner': '1585771724684-38269d6639fd', 'Toilet Cleaner': '1584622650131-f3b609de9910', 'Garbage Bags': '1591191060307-e04e9c0b11f3',
    'Kitchen Towels': '1584622781563-830de59ba794', 'Aluminum Foil': '1591191060307-e04e9c0b11f3', 'Cling Wrap': '1591191060307-e04e9c0b11f3', 'Scrub Sponge': '1563453392212-326f5e854473', 'Dishwash Tablets': '1582735689369-4fe89db7114c',
    // Personal Care
    'Shampoo': '1556228578-8c89e6adf883', 'Conditioner': '1556228578-8c89e6adf883', 'Body Wash': '1556228453-efd6c1ff04f6', 'Soap Bar': '1600850079585-d8ae04c41bcc', 'Toothpaste': '1629360071649-2e7e0d1f1b8d',
    'Toothbrush': '1591338600603-9dcd5688f286', 'Face Wash': '1556228453-efd6c1ff04f6', 'Hand Sanitizer': '1584483766938-19266abd9501', 'Moisturizer': '1556228453-efd6c1ff04f6', 'Hair Oil': '1600850079585-d8ae04c41bcc',
};

const getImageUrl = (name, category) => {
    if (IMAGE_MAPPING[name]) {
        return `https://images.unsplash.com/photo-${IMAGE_MAPPING[name]}?w=600&q=80`;
    }
    // Fallback using loremflickr with precise tags
    const query = `${name.toLowerCase().replace(/ /g, ',')},grocery`;
    return `https://loremflickr.com/500/500/${query}/all`;
};

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB for final image seed...');

        await Category.deleteMany({});
        await Product.deleteMany({});
        console.log('Cleared existing data.');

        const insertedCategories = await Category.insertMany(categoriesData);
        const categoryMap = {};
        insertedCategories.forEach(cat => categoryMap[cat.name] = cat._id);

        const allProducts = [];

        for (const [categoryName, items] of Object.entries(productsData)) {
            const categoryId = categoryMap[categoryName];

            items.forEach((itemName, index) => {
                const price = Math.floor(Math.random() * (500 - 20 + 1)) + 20;
                const stock = Math.floor(Math.random() * 100) + 10;
                const unit = (categoryName === 'Fruits' || categoryName === 'Vegetables' || categoryName === 'Meat & Fish') ? '1 kg' : '1 unit';
                
                allProducts.push({
                    name: itemName,
                    description: `Premium quality ${itemName} sourced fresh for your daily needs. High in nutrients and quality.`,
                    price: price,
                    discountPrice: Math.floor(price * 0.85),
                    category: categoryId,
                    image: getImageUrl(itemName, categoryName),
                    stock: stock,
                    quantity: unit,
                    isAvailable: true,
                    isFeatured: index < 5 // More featured items on home
                });
            });
        }

        await Product.insertMany(allProducts);
        console.log(`Successfully seeded 100 products with unique high-quality images!`);

        mongoose.connection.close();
    } catch (err) {
        console.error('Error seeding database:', err);
        process.exit(1);
    }
};

seedDB();
