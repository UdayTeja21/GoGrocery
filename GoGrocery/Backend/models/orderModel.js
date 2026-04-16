// const mongoose = require('mongoose');

// const orderSchema = new mongoose.Schema({
//     userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//     items: [
//         {
//             productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
//             quantity: { type: Number, required: true }
//         }
//     ],
//     totalPrice: { type: Number, required: true },
//     status: { type: String, default: "Pending" },
//     createdAt: { type: Date, default: Date.now }
// });

// // const Order = mongoose.model("Order", orderSchema);
// const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);
// module.exports = Order;








const mongoose = require("mongoose");

// Check if the model is already defined to prevent overwrite errors
const Order = mongoose.models.Order || mongoose.model("Order", new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [
        {
            productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
            quantity: { type: Number, required: true }
        }
    ],
    totalPrice: { type: Number, required: true },
    status: { type: String, default: "Pending" },
    createdAt: { type: Date, default: Date.now }
}));

module.exports = Order;
