const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

main().then(res => console.log("Connection to DB Successful")).catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/nomado');
};

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({ ...obj, owner: "69ffbe0b742e045384a72d4e" }));
    await Listing.insertMany(initData.data);
    console.log("Data was initialized")
};

initDB();