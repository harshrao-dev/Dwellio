const Listing = require("../models/listing");

const axios = require("axios");

async function getCoordinates(location) {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${location}`;
    
    const response = await axios.get(url, {
        headers: {
            "User-Agent": "airbnb-clone-app"
        }
    });
    
    if (response.data.length > 0) {
        return {
            type: "Point",
            coordinates: [
                parseFloat(response.data[0].lon),
                parseFloat(response.data[0].lat)
            ]
        };
    } else {
        throw new Error("Location not found");
    }
}

module.exports.index = async (req, res) => {
    let { search, category, price, rating } = req.query;

    let query = {};

    //search
    if (search && search.trim() !== "") {
        query.$or = [
            { title: { $regex: search, $options: "i" } },
            { location: { $regex: search, $options: "i" } },
            { country: { $regex: search, $options: "i" } },
        ];
    }

    //category
    if (category) {
        let categories = category.split(",");
        query.category = { $in: categories };
    }

    if (price === "budget") {
        query.price = { $lt: 1000 };
    }

    if (rating === "top") {
        query.avgRating = { $gte: 4 };
    }

    if (rating === "new") {
        query.reviews = { $size: 0 };
    }

    let allListings = await Listing.find(query);

    res.render("listings/index.ejs", {
        allListings,
        category,
        price,
        rating,
        search
    });
};

module.exports.renderNewForm = async(req, res) => {
    res.render("listings/new.ejs")
}

module.exports.showListing = async(req, res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id).populate({path : "reviews", populate : {path : "author"},}).populate("owner");
    if(!listing){
        req.flash("error", "Does Not Exist");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs", {listing})
}

module.exports.createListing = async(req, res) => {
    try {
        const geometry = await getCoordinates(req.body.listing.location);

        let url = req.file.path;
        let filename = req.file.filename;
        
        const newListing = new Listing(req.body.listing);
        newListing.image = {url, filename};
        newListing.owner = req.user._id;
        newListing.geometry = geometry;

        await newListing.save();
        req.flash("success", "new listing created!");
        res.redirect("/listings");

    } catch (err) {
        req.flash("error", "Invalid location!");
        res.redirect("/listings/new");
    }
}

module.exports.renderEditForm = async (req, res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error", "Does Not Exist");
        return res.redirect("/listings");
    }
    let orignalImageUrl = listing.image.url;
    orignalImageUrl = orignalImageUrl.replace("/upload", "/upload/w_250")
    res.render("listings/edit.ejs", {listing, orignalImageUrl}); 
}

module.exports.updateListing = async (req, res)=>{
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing});

    if(typeof req.file != "undefined"){
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url, filename};
        await listing.save();
    }

    req.flash("success", "Listing Updated!")
    res.redirect(`/listings/${id}`);
}

module.exports.destroyListing = async (req, res)=>{
    let {id} = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
}