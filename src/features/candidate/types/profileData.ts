
import type{ CompletionProfile } from "./candidate.types.ts";
import type{ CompletionItem } from "./candidate.types.ts";

export function returnItems(profile: CompletionProfile): CompletionItem[] {
    return [
        {
            key: "firstName",
            points: 10,
            complete: Boolean(profile.firstName?.trim()),
            message: "Add your first name."
        },
        {
            key: "headline",
            points: 10,
            complete: Boolean(profile.headline?.trim()),
            message: "Write a headline so recruiters can quickly understand your role."
        },
        {
            key: "about",
            points: 10,
            complete: Boolean(profile.about?.trim()),
            message: "Add a short summary about yourself."
        },
        {
            key: "function",
            points: 15,
            complete: Boolean(profile.function?.trim()),
            message: "Choose your job function."
        },
        {
            key: "specializations",
            points: 15,
            complete: profile.specializations.length >= 1,
            message: "Add at least one specialization."
        },
        {
            key: "skills",
            points: 15,
            complete: profile.skills.length >= 3,
            message: "Add at least three skills."
        },
        {
            key: "industries",
            points: 10,
            complete: profile.industries.length >= 1,
            message: "Choose at least one industry."
        },
        {
            key: "locations",
            points: 10,
            complete:
                profile.locations.length >= 1 ||
                profile.remotePreference === "yes",
            message: "Add a preferred location or select remote work."
        },
        {
            key: "resume",
            points: 5,
            complete: Boolean(profile.resumeAssetId),
            message: "Upload your résumé."
        }
    ];
}

