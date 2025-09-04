const translations = require("./translations.json");
const sendResponse = function (
  res,
  statusCode,
  success,
  msgKey,
  lang = "en",
  data = {}
) {
  // check if language is avaliable or by default language is english
  if (!translations[lang]) {
    console.error(`Invalid language: ${lang}`);
    lang = "en";
  }

  //  get translated message 
  const translatedMsg = translations[lang][msgKey];
  console.log(translatedMsg);

  res.status(statusCode).json({
    success,
    msg: translatedMsg,
    data,
  });
};

module.exports = sendResponse;
