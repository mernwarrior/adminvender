export interface HeroSection {
  title: string
  subtitle: string
  trustText: string
  bgImage?: string
  smallDesc?:string
}

export interface FeaturedRaffles {
  title: string
  description: string
}

export interface Settings {
  _id: string
  __v: number
  createdAt: string
  updatedAt: string

  hero: HeroSection
  featuredRaffles: FeaturedRaffles

  numbersSpeak: NumbersSpeak
  toolsSection: ToolsSection
  startRaffleSection: StartRaffleSection
}
// GET
export interface GetSettingsResponse {
  status: string
  message: string
  data: Settings
  httpStatus: number
}

// UPDATE
export interface UpdateSettingsPayload {
  id: string
  payload: FormData
}

export interface UpdateSettingsResponse {
  status: string
  message: string
  data: Settings
  httpStatus: number
}

export interface NumbersSpeakItem {
  value: string
  label: string
}

export interface NumbersSpeak {
  title: string
  items: NumbersSpeakItem[]
}

export interface ToolItem {
  icon: string
  title: string
  description: string
}

export interface ToolsSection {
  title: string
  items: ToolItem[]
}

export interface StartRaffleSection {
  smallHeading: string
  titleHeading: string
  description: string
}


// ─── About Types ──────────────────────────────────────────────────────────────

export interface AboutData {
    _id: string
    description: string
    createdAt: string
    updatedAt: string
    __v: number
}

export interface GetAboutResponse {
    status: string
    message: string
    data: AboutData
    httpStatus: number
}

export interface UpdateAboutPayload {
    id: string
    payload: {
        description: string
    }
}

export interface UpdateAboutResponse {
    status: string
    message: string
    data: AboutData
    httpStatus: number
}

export interface AboutFormValues {
    description: string
}

// ─── FAQ Types ────────────────────────────────────────────────────────────────
// Add these to your existing src/types/SettingsType.ts

export interface FaqItem {
    question: string
    answer: string
}

export interface FaqSection {
    title: string
    faqs: FaqItem[]
}

export interface FaqData {
    _id: string
    pageHeading: string
    sections: FaqSection[]
}

export interface GetFaqResponse {
    data: FaqData
}

export interface UpdateFaqPayload {
    id: string
    payload: {
        pageHeading: string
        sections: FaqSection[]
    }
}

export interface UpdateFaqResponse {
    success: boolean
    message: string
    data: FaqData
}
// ─── Feature Settings Types ───────────────────────────────────────────────────

// ─── Feature Settings Types ───────────────────────────────────────────────────

export type FeatureItem = {
    title: string
    description: string
    _id?: string
}

export type FeatureCategory = {
    name: string
    features: FeatureItem[]
    _id?: string
}

export type FeatureData = {
    _id: string
    pageHeading: string
    heroSubtitle: string
    categories: FeatureCategory[]
}

// ─── API Response Types ───────────────────────────────────────────────────────

export type GetFeatureResponse = {
    status: string
    message: string
    data: FeatureData
    httpStatus: number
}

export type UpdateFeaturePayload = {
    id: string
    payload: {
        pageHeading?: string
        heroSubtitle?: string
        categories: {
            name: string
            features: {
                title: string
                description: string
            }[]
        }[]
    }
}

export type UpdateFeatureResponse = {
    status: string
    message: string
    data: FeatureData
    httpStatus: number
}

// ─── Form Types ───────────────────────────────────────────────────────────────

export type FeatureFormValues = {
    pageHeading: string
    heroSubtitle: string
    categories: {
        name: string
        features: {
            title: string
            description: string
        }[]
    }[]
}

// ─── Raw API shapes ───────────────────────────────────────────────────────────

export interface PricingHero {
    heading: string
    subheading: string
}

export interface PricingPlan {
    _id?: string
    name: string
    tagline: string
    badge: string
    price: number
    currency: string
    billingCycle: string
    isPopular: boolean
    buttonText: string
    sortOrder: number
    features: string[]
}

export interface PricingData {
    _id: string
    hero: PricingHero
    plans: PricingPlan[]
}

// ─── API Response shapes ──────────────────────────────────────────────────────

export interface GetPricingResponse {
    status: string
    message: string
    data: PricingData
    httpStatus: number
}

export interface UpdatePricingResponse {
    status: string
    message: string
    data: PricingData
    httpStatus: number
}

// ─── Mutation payload ─────────────────────────────────────────────────────────

export interface UpdatePricingPayload {
    id: string
    payload: {
        hero: PricingHero
        plans: Omit<PricingPlan, '_id'>[]
    }
}

// ─── React Hook Form values ───────────────────────────────────────────────────

export interface PricingPlanFormValues {
    name: string
    tagline: string
    badge: string
    price: number
    currency: string
    billingCycle: string
    isPopular: boolean
    buttonText: string
    sortOrder: number
    features: { value: string }[]   // useFieldArray requires object items
}

export interface PricingFormValues {
    heroHeading: string
    heroSubheading: string
    plans: PricingPlanFormValues[]
}


export interface GeneralData {
    _id: string
    footer: {
        logo: string
        flag: string
        flagname: string
        copyright: string
        socialMedia: {
            name: string
            url: string
            icon: string
            _id?: string
        }[]
    }
    updatedAt: string
}
 
export interface GetGeneralResponse {
    status: string
    message: string
    data: GeneralData
    httpStatus: number
}
 
export interface UpdateGeneralPayload {
    id: string
    payload: FormData
}
 
export interface UpdateGeneralResponse {
    status: string
    message: string
    data: GeneralData
    httpStatus: number
}
 
// ─── Terms Types ──────────────────────────────────────────────────────────────
 
export interface TermsData {
    _id: string
    description: string
    title: string
    updatedAt: string
}
 
export interface GetTermsResponse {
    status: string
    message: string
    data: TermsData
    httpStatus: number
}
 
export interface UpdateTermsResponse {
    status: string
    message: string
    data: TermsData
    httpStatus: number
}
 
export interface TermsFormValues {
    description: string
    title:string
}
 
export interface UpdateTermsPayload {
    id: string
    payload: {
        description: string
         title:string
    }
}
 
// ─── Privacy Types ──────────────────────────────────────────────────────────────
 
export interface PrivacyData {
    _id: string
    description: string
    title: string
    updatedAt: string
}
 
export interface GetPrivacyResponse {
    status: string
    message: string
    data: TermsData
    httpStatus: number
}
 
export interface UpdatePrivacyResponse {
    status: string
    message: string
    data: TermsData
    httpStatus: number
}
 
export interface PrivacyFormValues {
    title:string;
    description: string
}
 
export interface UpdatePrivacyPayload {
    id: string
    payload: {
         title:string
        description: string

    }
}
 