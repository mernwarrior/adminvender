import { useMutation, useQuery } from '@tanstack/react-query'
import axiosInstance from 'src/configs/axios.config'

import {
    GetSmtpResponse,
    SmtpData,
    SmtpFormValues,
    TestSmtpPayload,
    TestSmtpResponse,
    UpdateSmtpResponse
} from 'src/types/smtpTypes'

// ─── API Functions ─────────────────────────────────────────────────────────

const getSmtpSettings = async (): Promise<SmtpData> => {
    const res = await axiosInstance.get<GetSmtpResponse>('/smtp')
    return res.data.data
}

const updateSmtpSettings = async (payload: SmtpFormValues): Promise<UpdateSmtpResponse> => {
    const res = await axiosInstance.post<UpdateSmtpResponse>('/smtp', payload)
    return res.data
}

const testSmtpSettings = async (payload: TestSmtpPayload): Promise<TestSmtpResponse> => {
    const res = await axiosInstance.post<TestSmtpResponse>('/smtp/test', payload)
    return res.data
}

// ─── Hooks ─────────────────────────────────────────────────────────────────

export const useFetchSmtpSettings = () =>
    useQuery({
        queryKey: ['smtp_settings'],
        queryFn: getSmtpSettings
    })

export const useUpdateSmtpSettings = (options?: any) =>
    useMutation<UpdateSmtpResponse, Error, SmtpFormValues>({
        mutationFn: updateSmtpSettings,
        ...options
    })

export const useTestSmtpSettings = (options?: any) =>
    useMutation<TestSmtpResponse, Error, TestSmtpPayload>({
        mutationFn: testSmtpSettings,
        ...options
    })