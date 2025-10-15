const mongooes = require('mongoose')

const userSchema = new mongooes.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowcase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    username: {
        type: String
    }
}, {timestamps: true})

const user = mongooes.model("User",userSchema);
model.exports = user;