const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
    package_name: {
        type: String,
        required: [true, 'Package name is required']
    },
    package_price: {
        type: Number,
        required: [true, 'Package price is required']
    },
    number_of_users: {
        type: Number,
        required: [true, 'Number of users is required']
    },
    number_of_properties: {
        type: Number,
        required: [true, 'Number of properties is required']
    },
    features: {
        type: Array,
        required: [true, 'Features are required']
    },
    most_popular: {
        type: Boolean,
        default: false
    }
});

const Package = mongoose.model('Package', packageSchema);

module.exports = Package;
