import Order from "../models/orderModel.js";
import sendResponse from "../utils/sendResponse.js";
import restaurant from "../models/restaurantModel.js";

// order Create
export const orderCreate = async (req, res) => {
  try {
    const { userId, items, status } = req.body;

    if (!userId || !items) {
      sendResponse(res, false, "Invalid order data");
    }

    let totalAmount = 0;
    let orderItems = [];

    // Calculate
    for (let item of items) {
      const restaurantItem = await restaurant.findById(item.restaurantItemId);
      if (!restaurantItem) {
        return res
          .status(404)
          .json({ message: `Menu item ${item.restaurantItemId} not found` });
      }
      totalAmount += restaurantItem.price * item.quantity;
      console.log(totalAmount);

      orderItems.push({
        restaurantItemId: restaurantItem._id,
        name: restaurantItem.name,
        price: restaurantItem.price,
        quantity: item.quantity,
      });
    }

    // Create new order
    const newOrder = new Order({
      userId,
      items: orderItems,
      totalAmount,
      status,
    });

    await newOrder.save();
    console.log(newOrder);

    res
      .status(201)
      .json({ message: "Order placed successfully", order: newOrder });
  } catch (error) {
    console.log(error);

    sendResponse(res, false, error);
  }
};

// get order by admin
export const orderGet = async (req, res) => {
  try {
    if (!req.user.isAdmin) sendResponse(res, false, "Un-authorized");
    const id = req.params.id;
    const orderedItemGet = await Order.findById(id);
    if (!orderedItemGet) {
      sendResponse(res, false, "Not any orders avaiable");
    } else {
      sendResponse(res, true, "Orders recieve successfully", orderedItemGet);
    }
  } catch (error) {
    sendResponse(res, false, error);
  }
};

// update order (only for admin)

export const orderUpdate = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ["Pending", "Processing", "Completed", "Cancelled"];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    // Find and update order
    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updatedOrder) {
      sendResponse(res, false, "Order not found");
    }
    sendResponse(res, true, "Order status updated successfully");
  } catch (error) {
    sendResponse(res, false, error.message);
  }
};

// order cancel/delete
export const orderCancel = async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      sendResponse(res, false, "Un-authorized");
    }
    const id = req.params.id;
    const cancelOrder = await Order.findByIdAndDelete(id);
    sendResponse(res, true, "Order cancel successfully", cancelOrder);
  } catch (error) {
    sendResponse(res, false, false);
  }
};
