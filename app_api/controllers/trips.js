const mongoose = require('mongoose');
const Trip = require('../models/travlr');
const Model = mongoose.model('trips');

//Get trips - list all the trips 
//regardless of outcome, response must include HTML status code
// JSON message to the requesting client
const tripsList = async(req, res) => {
    const q = await Model
        .find({}) //no filter, return all records
        .exec();

    if(!q)
    {
        return res
                .status(404)
                .json(err);
    }else {
        return res  
            .status(200)
            .json(q);
        }   

};

const tripsFindByCode = async(req, res) => {
    const q = await Model
        .find({'code': req.params.tripCode}) //no filter, return all records
        .exec();

    if(!q)
    {
        return res
                .status(404)
                .json(err);
    }else {
        return res  
            .status(200)
            .json(q);
        }   

};

module.exports = {
    tripsList,
    tripsFindByCode
};