export const sendResponse = (res, success, message, data = {}) => {
  return res.json({ success, message, data });
};
