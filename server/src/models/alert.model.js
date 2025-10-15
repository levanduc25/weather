const mongooes =  require("mongoose")

const alertSchema = new mongooes.Schema({
    user: {
        type: mongooes.Schema.ObjectId,
        ref: "User",
        required: true
    },
    city: {
        type: String,
        required: true
    },
    alertType: {
        type: String,
        enum: ['rain_tomorrow', 'extreme_temp_high', 'extreme_temp_low']
    },
    contactInfo: {
        type: String,
        required: true,
    },
    isActive: {
        type: String,
        required: true
    }
}, {timestamps: true})

const Alert = mongoose.model('Alert', alertSchema);
module.exports = Alert;