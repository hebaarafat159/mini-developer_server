import 'dotenv/config';
import mongoose, { Schema } from "mongoose";

const userSchema = new Schema({
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    email: { type: String, required: true },
    mobile: { type: String, required: true },
    hear_about_us: { type: String },
    questions: { type: String },
    accept_terms: { type: Boolean, default: false },
    accept_markitting_news: { type: Boolean, default: false },
    lastLoggedinTime:
    {
        type: Number,
        required: true,
        default: function () {
            return new Date().getTime();
        }
    }
}, {
    timestamp: true
});

export default mongoose.model('parents', userSchema);