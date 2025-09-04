import restaurant from "../models/restaurantModel.js";
import sendResponse from "../utils/sendResponse.js";

// Create
//only admin create menu
export const createRestaurant = async (req, res) => {
  const { name, description, price, category, image, availability } = req.body;

  try {
    if (!req.user.isAdmin) return sendResponse(res, false, "Unauthorized");
    if (!name || !description || !category) {
      sendResponse(res, true, "please provide details...");
    }

    const createData = new restaurant({
      name,
      description,
      price,
      category,
      image,
      availability,
    });

    await createData.save();
    sendResponse(res, true, "Restaurant data created succesfully.", {
      createData,
    });
  } catch (error) {
    sendResponse(res, false, error);
  }
};

//Get All Data
export const getAllDatasRestaurant = async (req, res) => {
  try {
    const { search } = req.query;
    let filter = {};

    if (search) {
      if (!isNaN(search)) {
        filter = {
          $or: [{ price: Number(search) }],
        };
      } else {
        filter = {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } },
            { category: { $regex: search, $options: "i" } },
            { category: { $regex: search, $options: "i" } },
          ],
        };
      }
    }

    const getAllDatas = await restaurant.find(filter);
    sendResponse(res, true, "All Restaurants get successfully", {
      getAllDatas,
    });
  } catch (error) {
    sendResponse(res, false, error);
  }
};

// Get Data
export const getDataRestaurant = async (req, res) => {
  try {
    if (!restaurant) {
      sendResponse(res, false, "No restauant found");
    }
    const id = req.params.id;
    const getOneData = await restaurant.findById(id);
    sendResponse(res, true, "Restaurant get Successfully", {
      getOneData,
    });
  } catch (error) {
    sendResponse(res, false, error);
  }
};

// Update
// only admin update menu
export const updateRestaurant = async (req, res) => {
  try {
    if (!req.user.isAdmin) return sendResponse(res, false, "Unauthorized");

    const id = req.params.id;
    const updateData = await restaurant.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    sendResponse(res, true, "Restaurant updated succssfully", {
      updateData,
    });
  } catch (error) {
    sendResponse(res, false, error);
  }
};

// Delete
// only admin delete
export const deleteRestaurant = async (req, res) => {
  try {
    if (!req.user.isAdmin) return sendResponse(res, false, "Unauthorized");

    const id = req.params.id;
    const deleteData = await restaurant.findByIdAndDelete(id);
    sendResponse(res, true, "Restaurant deleted successfully", {
      deleteData,
    });
  } catch (error) {
    sendResponse(res, false, error);
  }
};
