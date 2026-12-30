import test from "node:test";
import assert from "node:assert/strict";
import Membership from "../model/membership.model.ts";
import CandidateReferral from "../model/candidate-referral.model.ts";
import { getCandidateReferral } from "../service/membership.service.ts";

test("only accepted members can obtain a candidate referral", async t => {
    t.mock.method(Membership, "findOne", (() => Promise.resolve(null)) as typeof Membership.findOne);
    await assert.rejects(getCandidateReferral("507f1f77bcf86cd799439011"), /Only accepted members/);
});

test("candidate referral reports remaining invites from the stored count", async t => {
    t.mock.method(Membership, "findOne", (() => Promise.resolve({ status: "accepted" })) as typeof Membership.findOne);
    t.mock.method(CandidateReferral, "findOne", (() => Promise.resolve({ code: "3970F4B3", maxUses: 5, usedCount: 2 })) as typeof CandidateReferral.findOne);
    assert.deepEqual(await getCandidateReferral("507f1f77bcf86cd799439011"), { code: "3970F4B3", maxUses: 5, usedCount: 2, remaining: 3 });
});
