const Listing = require("../models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding-v6.js');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index = async (req, res) => {
    let { category } = req.query;
    let allListings;
    if (category)
        allListings = await Listing.find({ category });
    else
        allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
};

module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({ path: "reviews", populate: { path: "author" } }).populate("owner");
    if (!listing) {
        req.flash("error", "Listing You Requested Does Not Exist!");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs", { listing });
};

module.exports.search = async (req, res) => {
    let dest = req.query.q;
    let allListings = await Listing.find({
        $or: [
            { location: { $regex: `\\b${dest}\\b`, $options: "i" } },
            { country: { $regex: `\\b${dest}\\b`, $options: "i" } }
        ]
    }).collation({ locale: "en", strength: 2 });
    res.render("listings/index.ejs", { allListings });
}

module.exports.createListing = async (req, res, next) => {
    // let {title,description,price,image,location,country} = req.body;
    // let listing = req.body.listing;
    // if (!req.body.listing) {
    //     throw new ExpressError(400, "Send valid data for listing");
    // }

    let response = await geocodingClient
        .forwardGeocode({
            query: req.body.listing.location,
            limit: 1,
        })
        .send();
    let filename = req.file.filename;
    let url = req.file.path;

    const newListing = new Listing(req.body.listing);

    // if (!newListing.title) {
    //     throw new ExpressError(400, "Title is missing!");
    // }
    // if (!newListing.description) {
    //     throw new ExpressError(400, "Description is missing!");
    // }
    // if (!newListing.price) {
    //     throw new ExpressError(400, "Price is missing!");
    // }
    // if (!newListing.location) {
    //     throw new ExpressError(400, "Location is missing!");
    // }
    // if (!newListing.country) {
    //     throw new ExpressError(400, "Country is missing!");
    // }
    newListing.image = { filename, url };
    newListing.owner = req.user._id;
    newListing.geometry = response.body.features[0].geometry;
    await newListing.save();
    req.flash("success", "New Listing Created Successfully!");
    res.redirect("/listings");
};

module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing You Requested Does Not Exist!");
        return res.redirect("/listings");
    }
    let OriginalImageUrl = listing.image.url;
    OriginalImageUrl = OriginalImageUrl.replace("/upload", "/upload/w_250");
    res.render("listings/edit.ejs", { listing, OriginalImageUrl });
};

module.exports.updateListing = async (req, res) => {
    if (!req.body.listing) {
        throw new ExpressError(400, "Send valid data for listing");
    }
    let response = await geocodingClient
        .forwardGeocode({
            query: req.body.listing.location,
            limit: 1,
        })
        .send();
    let { id } = req.params;
    if (req.body.listing.location) {
        req.body.listing.geometry = response.body.features[0].geometry;
    }
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    if (typeof req.file !== "undefined") {
        let filename = req.file.filename;
        let url = req.file.path;
        listing.image = { filename, url };
        await listing.save();
    }
    req.flash("success", "Listing Updated Successfully!");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    const deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "Listing Deleted Successfully!");
    res.redirect("/listings");
};



