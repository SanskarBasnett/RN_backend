// Re-exports the multer upload instance from config/multer.js
// so routes can import from either location
const upload = require("../config/multer");

module.exports = upload;
