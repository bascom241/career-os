import Candidate from "../model/candidate.model.ts";
import type { CandidateProfileInput } from "../schemas/candidate.schema.ts";
import { AppError } from "../../../shared/errors/AppError.ts";
import type { CompletionProfile } from "../types/candidate.types.ts";
import { returnItems } from "../types/profileData.ts";
import type { CandidatePasswordChangeInput } from "../schemas/candidate.schema.ts";
import { InvalidCredentials, ResourceNotExistError } from "../../../shared/errors/HttpErrors.ts";
import { hashPassword, verifyPassword } from "../../../utils/password.ts";
import User from "../../auth/model/user.model.ts";


export const calculateProfileCompletion = (profile: CompletionProfile) => {
   const items = returnItems(profile); 

   let percentage = 0; 

   for(const item of items){
        if(item.complete){
            percentage = percentage + item.points; 
        }
   }; 
   
   const missingItems = items.filter((item) => !item.complete); 
   const nextItem = missingItems[0]; 

   

   return {
        percentage, 
        missing: missingItems.map((item)=> item.key), 
        nextAction: nextItem ? {
            field: nextItem.key, 
            message: nextItem.message
        } : null

   }


}

export const getCandidateProfile = async (userId: string) => {
    let profile = await Candidate.findOne({ userId });
    if (!profile) {
        try {
            profile = await Candidate.create({ userId });
        } catch (error) {
            if ((error as { code?: number }).code !== 11000) throw error;
            profile = await Candidate.findOne({ userId });
            if (!profile) throw error;
        }
    }
    return profile;
};

export const updateCandidateProfile = async (userId: string, data: CandidateProfileInput) => {
    await getCandidateProfile(userId);
    const { version, ...fields } = data;
    const profile = await Candidate.findOneAndUpdate(
        { userId, version },
        { $set: fields, $inc: { version: 1 } },
        { returnDocument: "after", runValidators: true }
    );
    if (!profile) throw new AppError("Profile has changed. Reload it before saving again", 409);
    return profile;
};


export const setNewPassword = async (userId:string, data: CandidatePasswordChangeInput)  => {
    const {oldPassword, newPassword} = data; 


    const user = await User.findById(userId);


    if(!user) {
        throw new ResourceNotExistError("user does not exists")
    }

    const isMatch = await verifyPassword(oldPassword,user.password); 


    if(!isMatch) {
        throw new InvalidCredentials("password is not correct, please use the reset link")
    }


    const hashedPassword = await hashPassword(newPassword); 

    user.password = hashedPassword; 
    await user.save(); 


}

