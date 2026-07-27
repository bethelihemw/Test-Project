const mongoose = require("mongoose");

const IdeaSchema = new mongoose.Schema({
    idea : {
        type: String,
        required: true,
        default: ''
    },
    description : {
        type: String,
        default: ''
    }
},
{timeStamp: true});

module.exports = mongoose.model("Idea", IdeaSchema);
