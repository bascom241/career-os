import { getCandidateProfile } from "./candidate.service.ts";

type OnboardingProfile = {
    firstName: string;
    headline?: string;
    about?: string;
    resumeAssetId?: unknown;
    function?: string | null;
    specializations: string[];
    skills: string[];
    industries: string[];
    locations: string[];
    remotePreference: string;
    currentStep: string;
};

export const buildCandidateOnboarding = (profile: OnboardingProfile) => {
    const requirements = [
        { key: "firstName", complete: !!profile.firstName },
        { key: "function", complete: !!profile.function },
        { key: "specializations", complete: profile.specializations.length > 0 },
        { key: "skills", complete: profile.skills.length >= 3 },
        { key: "industries", complete: profile.industries.length > 0 },
        { key: "locations", complete: profile.locations.length > 0 || profile.remotePreference === "yes" }
    ];

    const completionItems = [
        { key: "firstName", points: 10, complete: !!profile.firstName?.trim(), message: "Add your first name." },
        { key: "headline", points: 10, complete: !!profile.headline?.trim(), message: "Write a headline so recruiters can quickly understand your role." },
        { key: "about", points: 10, complete: !!profile.about?.trim(), message: "Add a short summary about yourself." },
        { key: "function", points: 15, complete: !!profile.function?.trim(), message: "Choose your job function." },
        { key: "specializations", points: 15, complete: profile.specializations.length > 0, message: "Add at least one specialization." },
        { key: "skills", points: 15, complete: profile.skills.length >= 3, message: "Add at least three skills." },
        { key: "industries", points: 10, complete: profile.industries.length > 0, message: "Choose at least one industry." },
        { key: "locations", points: 10, complete: profile.locations.length > 0 || profile.remotePreference === "yes", message: "Add a preferred location or select remote work." },
        { key: "resume", points: 5, complete: !!profile.resumeAssetId, message: "Upload your résumé." }
    ];
    const missingItems = completionItems.filter(item => !item.complete);
    const nextItem = missingItems[0];

    return {
        currentStep: profile.currentStep,
        membershipRequirementsStatus: "undecided",
        requirements,
        missingRequirements: requirements.filter(requirement => !requirement.complete).map(requirement => requirement.key),
        profileCompletion: {
            percentage: completionItems.reduce((total, item) => total + (item.complete ? item.points : 0), 0),
            missing: missingItems.map(item => item.key),
            nextAction: nextItem ? { field: nextItem.key, message: nextItem.message } : null
        }
    };
};

export const getCandidateOnboarding = async (userId: string) => {
    const profile = await getCandidateProfile(userId);
    return buildCandidateOnboarding(profile);
};
