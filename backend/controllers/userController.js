import hotelData from "../models/hotelData.js";
import { sendResponse } from "../utils/response.js";

export const createHotelData = async (req, res) => {
  try {
    // Create
    const createHotel = new hotelData(req.body);
    const saveHotel = createHotel.save();
    sendResponse(res, true, "Hotel Data Created Successfully", { saveHotel });
  } catch (error) {
    sendResponse(res, false, error.message);
  }
};

export const getsHotelData = async (req, res) => {
  try {
    const { search } = req.query;
    let filter = {};
    if (search) {
      if (!isNaN(search)) {
        filter = {
          $or: [{ price: Number(search) }, { phone: Number(search) }],
        };
      } else {
        filter = {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { location: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } },
          ],
        };
      }
    }

    const hotels = await hotelData.find(filter);
    sendResponse(res, true, "All Datas get Successfully", { hotels });
  } catch (error) {
    sendResponse(res, false, error.message);
  }
};

export const getHotelData = async (req, res) => {
  try {
    const id = req.params.id;
    const getHotel = await hotelData.findById(id);
    if (!getHotel) {
      return sendResponse(res, false, "Hotel not found");
    }
    return sendResponse(res, true, "Hotel Data get Successfully", { getHotel });
  } catch (error) {
    sendResponse(res, false, error.message);
  }
};
export const updateHotelData = async (req, res) => {
  try {
    const id = req.params.id;
    const updateHotel = await hotelData.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    sendResponse(res, true, "Hotel Data update Successfully", { updateHotel });
  } catch (error) {
    sendResponse(res, false, error.message);
  }
};
export const deleteHotelData = async (req, res) => {
  try {
    const id = req.params.id;
    const deleteHotelData = await hotelData.findByIdAndDelete(id);
    sendResponse(res, true, "Hotel Data delete Successfully", {
      deleteHotelData,
    });
  } catch (error) {
    sendResponse(res, false, error.message);
  }
};
