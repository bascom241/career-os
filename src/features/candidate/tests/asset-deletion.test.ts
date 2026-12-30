import test from "node:test";
import assert from "node:assert/strict";
import { v2 as cloudinary } from "cloudinary";
import Asset from "../model/asset.model.ts";
import Candidate from "../model/candidate.model.ts";
import { deleteCandidateAsset } from "../service/asset.service.ts";
import { buildCandidateOnboarding } from "../service/onboarding.service.ts";

const id = "507f1f77bcf86cd799439011";
const userId = "507f1f77bcf86cd799439012";

test("deleting a resume clears only that exact profile reference and removes the owned asset", async t => {
    const original = process.env.CLOUDINARY_URL;
    process.env.CLOUDINARY_URL = "cloudinary://key:secret@example";
    t.after(() => { if (original === undefined) delete process.env.CLOUDINARY_URL; else process.env.CLOUDINARY_URL = original; });
    t.mock.method(Asset, "findOne", (() => Promise.resolve({ _id: id, kind: "resume", publicId: "asset", resourceType: "raw" })) as typeof Asset.findOne);
    const destroy = t.mock.method(cloudinary.uploader, "destroy", (async () => ({ result: "ok" })) as typeof cloudinary.uploader.destroy);
    const update = t.mock.method(Candidate, "findOneAndUpdate", (() => Promise.resolve(null)) as typeof Candidate.findOneAndUpdate);
    const remove = t.mock.method(Asset, "deleteOne", (() => Promise.resolve({ acknowledged: true, deletedCount: 1 })) as typeof Asset.deleteOne);
    await deleteCandidateAsset(userId, id);
    assert.deepEqual(destroy.mock.calls[0]!.arguments, ["asset", { resource_type: "raw", type: "authenticated" }]);
    assert.deepEqual(update.mock.calls[0]!.arguments, [{ userId, resumeAssetId: id }, { $set: { resumeAssetId: null }, $inc: { version: 1 } }]);
    assert.deepEqual(remove.mock.calls[0]!.arguments, [{ _id: id, userId }]);
});

test("deleting a resume makes it missing from profile completion", () => {
    const profile = { firstName: "Ada", headline: "Designer", about: "Designer", function: "Design", specializations: ["Product"], skills: ["Design", "Research", "Figma"], industries: ["Health"], locations: ["Lagos"], remotePreference: "no", currentStep: "profile" };
    assert.equal(buildCandidateOnboarding({ ...profile, resumeAssetId: id }).profileCompletion.percentage, 100);
    const result = buildCandidateOnboarding({ ...profile, resumeAssetId: null }).profileCompletion;
    assert.equal(result.percentage, 95);
    assert.deepEqual(result.missing, ["resume"]);
});

test("invalid asset IDs return not found", async () => {
    await assert.rejects(deleteCandidateAsset(userId, "invalid"), (error: unknown) => (error as { statusCode?: number }).statusCode === 404);
});
