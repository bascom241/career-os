export const CandidateFunction = {
    Product : "Product", 
    Engineering: "Engineering", 
    Design: "Design", 
    Data_Ml: "Data & Ml", 
    Growth: "Growth", 
    Sales: "Sales", 
    Operations: "Operations", 
    Marketing: "Marketing", 
    Finance: "Finance", 
    Customer_Success: "Customer Success", 
    People_HR: "People & HR", 
    Legal_Complaince: "Legal & Complaince", 
    Founder_GM: "Founder & GM", 
    Other: "Other"
} as const 

export type CompletionProfile = {
    firstName: string
    headline: string
    about: string
    function: string
    specializations: string[]
    skills: string[]
    industries: string[]
    locations: string[]
    remotePreference: string
    resumeAssetId: string 
}

export type CompletionItem = {
    key: string
    points: number
    complete: boolean
    message: string
}

export const  LanguagePrefrence = {
    ENGLISH: "english", 
    ARABIC: "arabic", 
    FRENCH: "french" 
} as const 