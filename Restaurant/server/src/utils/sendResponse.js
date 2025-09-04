const sendResponse = (res, succses, message, data = {}) => {
  return res.json({ succses, message, data });
};

export default sendResponse;
