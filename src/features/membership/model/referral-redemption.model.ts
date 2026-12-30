import mongoose, { Schema } from "mongoose";

const referralRedemptionSchema = new Schema({
    referralId: { type: Schema.Types.ObjectId, ref: "CandidateReferral", required: true },
    referredUserId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    redeemedAt: { type: Date, required: true, default: Date.now }
}, { timestamps: true });

export default mongoose.model("ReferralRedemption", referralRedemptionSchema);
