

import { useMutation, useQuery } from '@tanstack/react-query'
import axiosInstance from 'src/configs/axios.config'
import { AboutData, GetAboutResponse, GetSettingsResponse, Settings, UpdateAboutPayload, UpdateAboutResponse,
   UpdateSettingsPayload, UpdateSettingsResponse,FaqData, GetFaqResponse, UpdateFaqPayload, UpdateFaqResponse, 
   FeatureData,
   GetFeatureResponse,
   UpdateFeaturePayload,
   UpdateFeatureResponse,
   PricingData,
   GetPricingResponse,
   UpdatePricingResponse,
   UpdatePricingPayload,
   GeneralData,
   GetGeneralResponse,
   UpdateGeneralPayload,
   UpdateGeneralResponse,
   GetTermsResponse,
   TermsData,
   UpdateTermsResponse,
   UpdateTermsPayload,
   UpdatePrivacyResponse,
   UpdatePrivacyPayload,
   PrivacyData,
   GetPrivacyResponse} from 'src/types/SettingsType'

//API Call........................................................

const getCurrentSetting = async (): Promise<Settings> => {
  const res = await axiosInstance.get<GetSettingsResponse>('/settings/host')
  return res.data.data
}

const updateSetting = async ({id,payload}: UpdateSettingsPayload): Promise<UpdateSettingsResponse> => {
  const res = await axiosInstance.patch<UpdateSettingsResponse>(`/settings/host/${id}`,payload,
    {
      headers: {'Content-Type': 'multipart/form-data' }
    }
  )
  return res.data
}

const getEntrantSetting = async (): Promise<Settings> => {
  const res = await axiosInstance.get<GetSettingsResponse>('/settings/entrant')
  return res.data.data
}

const updateEntSetting = async ({id,payload}: UpdateSettingsPayload): Promise<UpdateSettingsResponse> => {
  const res = await axiosInstance.patch<UpdateSettingsResponse>(`/settings/entrant/${id}`,payload,
    {
      headers: {'Content-Type': 'multipart/form-data' }
    }
  )
  return res.data
}

const getAboutSetting = async (): Promise<AboutData> => {
    const res = await axiosInstance.get<GetAboutResponse>('/settings/about')
    return res.data.data
}
 
const updateAboutSetting = async ({ id, payload }: UpdateAboutPayload): Promise<UpdateAboutResponse> => {
    const res = await axiosInstance.patch<UpdateAboutResponse>(
        `/settings/about/${id}`,
        payload,
        {
            headers: { 'Content-Type': 'application/json' }
        }
    )
    return res.data
}
 
const getFaqSetting = async (): Promise<FaqData> => {
    const res = await axiosInstance.get<GetFaqResponse>('/settings/faq')
    return res.data.data
}
 
const updateFaqSetting = async ({ id, payload }: UpdateFaqPayload): Promise<UpdateFaqResponse> => {
    const res = await axiosInstance.patch<UpdateFaqResponse>(
        `/settings/faq/${id}`,
        payload,
        {
            headers: { 'Content-Type': 'application/json' }
        }
    )
    return res.data
}

const getFeatureSetting = async (): Promise<FeatureData> => {
    const res = await axiosInstance.get<GetFeatureResponse>('/settings/feature')
    return res.data.data
}
 
const updateFeatureSetting = async ({ id, payload }: UpdateFeaturePayload): Promise<UpdateFeatureResponse> => {
    const res = await axiosInstance.patch<UpdateFeatureResponse>(
        `/settings/feature/${id}`,
        payload,
        {
            headers: { 'Content-Type': 'application/json' }
        }
    )
    return res.data
}
 
const getPricingSetting = async (): Promise<PricingData> => {
    const res = await axiosInstance.get<GetPricingResponse>('/settings/price')
    return res.data.data
}
 
const updatePricingSetting = async ({
    id,
    payload
}: UpdatePricingPayload): Promise<UpdatePricingResponse> => {
    const res = await axiosInstance.patch<UpdatePricingResponse>(
        `/settings/price/${id}`,
        payload,
        {
            headers: { 'Content-Type': 'application/json' }
        }
    )
    return res.data
}  

const getGeneralSetting = async (): Promise<GeneralData> => {
    const res = await axiosInstance.get<GetGeneralResponse>('/settings/general')
    return res.data.data
}
 
const updateGeneralSetting = async ({
    id,
    payload
}: UpdateGeneralPayload): Promise<UpdateGeneralResponse> => {
    const res = await axiosInstance.patch<UpdateGeneralResponse>(
        `/settings/general/${id}`,
        payload,
        {
            headers: { 'Content-Type': 'multipart/form-data' }
        }
    )
    return res.data
}
 
const getTermsSetting = async (): Promise<TermsData> => {
    const res = await axiosInstance.get<GetTermsResponse>('/settings/terms')
    return res.data.data
}
 
const updateTermsSetting = async ({ id, payload }: UpdateTermsPayload): Promise<UpdateTermsResponse> => {
    const res = await axiosInstance.patch<UpdateTermsResponse>(
        `/settings/terms/${id}`,
        payload,
        {
            headers: { 'Content-Type': 'application/json' }
        }
    )
    return res.data
}
 
const getPrivacySetting = async (): Promise<PrivacyData> => {
    const res = await axiosInstance.get<GetPrivacyResponse>('/settings/privacy')
    return res.data.data
}
 
const updatePrivacySetting = async ({ id, payload }: UpdatePrivacyPayload): Promise<UpdatePrivacyResponse> => {
    const res = await axiosInstance.patch<UpdatePrivacyResponse>(
        `/settings/privacy/${id}`,
        payload,
        {
            headers: { 'Content-Type': 'application/json' }
        }
    )
    return res.data
}
 

//Hook..................................................

export const useFetchFaqSetting = () =>
    useQuery({
        queryKey: ['faq_setting'],
        queryFn: getFaqSetting
    })
 
    export const useFetchFeature = () =>
    useQuery({
        queryKey: ['feature_setting'],
        queryFn: getFeatureSetting
    })

export const useUpdateFaqSetting = (options?: any) =>
    useMutation<UpdateFaqResponse, Error, UpdateFaqPayload>({
        mutationFn: updateFaqSetting,
        ...options
    })

 export const useUpdateFeature = (options?: any) =>
    useMutation<UpdateFeatureResponse, Error, UpdateFeaturePayload>({
        mutationFn: updateFeatureSetting,
        ...options
    })
 

export const useFetchAboutSetting = () =>
    useQuery({
        queryKey: ['about_setting'],
        queryFn: getAboutSetting
    })
 
export const useUpdateAboutSetting = (options?: any) =>
    useMutation<UpdateAboutResponse, Error, UpdateAboutPayload>({
        mutationFn: updateAboutSetting,
        ...options
    })
 
export const useFetchEntrantSetting = () =>
  useQuery({
    queryKey: ['current_setting'],
    queryFn: getEntrantSetting
  })

export const useUpdateEntSetting = (options?: any) =>
  useMutation<UpdateSettingsResponse, Error, UpdateSettingsPayload>({
    mutationFn: updateEntSetting,
    ...options
  })


export const useFetchCurrentSetting = () =>
  useQuery({
    queryKey: ['current_setting'],
    queryFn: getCurrentSetting
  })

export const useUpdateSetting = (options?: any) =>
  useMutation<UpdateSettingsResponse, Error, UpdateSettingsPayload>({
    mutationFn: updateSetting,
    ...options
  })

export const useFetchFeatureSetting = () =>
    useQuery({
        queryKey: ['feature_setting'],
        queryFn: getFeatureSetting
    })
 
export const useUpdateFeatureSetting = (options?: any) =>
    useMutation<UpdateFeatureResponse, Error, UpdateFeaturePayload>({
        mutationFn: updateFeatureSetting,
        ...options
    })

export const useFetchPricingSetting = () =>
    useQuery({
        queryKey: ['pricing_setting'],
        queryFn: getPricingSetting
    })
 
export const useUpdatePricingSetting = (options?: any) =>
    useMutation<UpdatePricingResponse, Error, UpdatePricingPayload>({
        mutationFn: updatePricingSetting,
        ...options
    })

export const useFetchGeneralSetting = () =>
    useQuery({
        queryKey: ['general_setting'],
        queryFn: getGeneralSetting
    })
 
export const useUpdateGeneralSetting = (options?: any) =>
    useMutation<UpdateGeneralResponse, Error, UpdateGeneralPayload>({
        mutationFn: updateGeneralSetting,
        ...options
    })


export const useFetchTermsSetting = () =>
    useQuery({
        queryKey: ['terms_setting'],
        queryFn: getTermsSetting
    })
 
export const useUpdateTermsSetting = (options?: any) =>
    useMutation<UpdateTermsResponse, Error, UpdateTermsPayload>({
        mutationFn: updateTermsSetting,
        ...options
    })


export const useFetchPrivacySetting = () =>
    useQuery({
        queryKey: ['Privacy_settings'],
        queryFn: getPrivacySetting
    })
 
export const useUpdatePrivacySetting = (options?: any) =>
    useMutation<UpdatePrivacyResponse, Error, UpdatePrivacyPayload>({
        mutationFn: updatePrivacySetting,
        ...options
    })