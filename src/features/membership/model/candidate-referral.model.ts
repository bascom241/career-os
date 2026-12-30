import mongoose, { Schema } from "mongoose";

const candidateReferralSchema = new Schema({
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    code: { type: String, required: true, unique: true },
    maxUses: { type: Number, required: true, default: 5 },
    usedCount: { type: Number, required: true, default: 0 }
}, { timestamps: true });

export default mongoose.model("CandidateReferral", candidateReferralSchema);
