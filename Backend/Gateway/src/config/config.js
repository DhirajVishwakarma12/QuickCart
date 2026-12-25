const dotenv = require("dotenv");
dotenv.config();

// Main server
if (!process.env.PORT) {
  console.log(
    "PORT is not defined in the environment variables.."
);
}

// Admin server
if (!process.env.ADMIN_URL) {
  console.log(
    "ADMIN_URL is not defined in the environment variables.."
  );
}

// Customer server
if (!process.env.CUSTOMER_URL) {
  console.log(
    "CUSTOMER_URL is not defined in the environment variables.."
);
}

// Services server
if (!process.env.SERVICES_URL) {
  console.log(
    "SERVICES_URL is not defined in the environment variables.."
  );
}

// Delivery Partner server
if (!process.env.DELIVERY_PARTNER_URL) {
  console.log(
    "DELIVERY_PARTNER_URL is not defined in the environment variables..",
  );
}

// Picker Packer server
if (!process.env.PICKER_PACKER_URL) {
  console.log(
    "PICKER_PACKER_URL is not defined in the environment variables..",
  );
}

// Introduction server
if(!process.env.INTRODUCTION_URL){
    console.log(
        "INTRODUCTION_URL is not defined in the environment variables.."
    );
}

// Purchase server
if(!process.env.PURCHASE_URL){
    console.log("PURCHASE_URL is not defined in the environment variables..")
}


// Config object
const config = {
  PORT: process.env.PORT,
  ADMIN_URL: process.env.ADMIN_URL,
  CUSTOMER_URL: process.env.CUSTOMER_URL,
  SERVICES_URL: process.env.SERVICES_URL,
  DELIVERY_PARTNER_URL: process.env.DELIVERY_PARTNER_URL,
  PICKER_PACKER_URL: process.env.PICKER_PACKER_URL,
  INTRODUCTION_URL: process.env.INTRODUCTION_URL,
  PURCHASE_URL: process.env.PURCHASE_URL
};

module.exports = config;
