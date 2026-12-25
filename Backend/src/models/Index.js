const adminModel = require("./Users/Admin.model");
const customerModel = require("./Users/Customer.model");
const deliveryPartnerModel = require("./Users/Delivery.model");
const pickerPackerModel = require("./Users/Picker.model");
const serviceProviderModel = require("./Users/service.model");
const purchasePartnerModel = require("./Users/Purchase.model");
const tokenModel = require("./Tokens.model");
const blackListModel = require("./BlackList.model");
const otpModel = require("./otp.model");

module.exports = {
  customerModel,
  otpModel,
  adminModel,
  deliveryPartnerModel,
  pickerPackerModel,
  serviceProviderModel,
  purchasePartnerModel,
  tokenModel,
  blackListModel,
};
