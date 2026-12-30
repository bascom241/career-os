import type { Request, Response, NextFunction } from "express";
import { getCandidateProfile, setNewPassword, updateCandidateProfile } from "../service/candidate.service.ts";
import { buildCandidateOnboarding, getCandidateOnboarding } from "../service/onboarding.service.ts";

const profileResponse = (profile: Awaited<ReturnType<typeof getCandidateProfile>>) => ({
    ...profile.toObject(),
    profileCompletion: buildCandidateOnboarding(profile).profileCompletion
});

export async function getProfile(_req: Request, res: Response, next: NextFunction) {
    try {
        const profile = await getCandidateProfile(res.locals.user.id);
        res.status(200).json({ success: true, data: profileResponse(profile) });
    } catch (error) {
        next(error);
    }
}

export async function updateProfile(req: Request, res: Response, next: NextFunction) {
    try {
        const profile = await updateCandidateProfile(res.locals.user.id, req.body);
        res.status(200).json({ success: true, data: profileResponse(profile) });
    } catch (error) {
        next(error);
    }
}

export async function getOnboarding(_req: Request, res: Response, next: NextFunction) {
    try {
        const onboarding = await getCandidateOnboarding(res.locals.user.id);
        res.status(200).json({ success: true, data: onboarding });
    } catch (error) {
        next(error);
    }
}


export async function changePassword (req: Request, res: Response, next: NextFunction) {
    try{
        const userId = res.locals.user.id;
        
        const dataToSend = {
            oldPassword: req.body.oldPassword, 
            newPassword: req.body.newPassword
        }; 


         await setNewPassword(userId, dataToSend); 
        res.status(200).json({success: true,message:"Password changed sucessfully"})
    }catch(err){
        next(err)
    }
}

