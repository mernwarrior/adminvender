import axios from "src/configs/axios.config";
import { useQuery, useMutation } from "@tanstack/react-query";
import { BannerListAPIResponse, ListAPIParams } from "src/types/bannerTypes";
import { UseMutationFunctionParams } from "src/types/commin"

const getBannerList = async (params: ListAPIParams): Promise<BannerListAPIResponse> => {
    const res = await axios.get(`/v2/banners`, { params });
    
return res?.data;
};

const addBanner = async (payload: FormData): Promise<void> => {
    await axios.post('/v2/addbanner', payload, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })
};

const deletebanner = async (bannerId: string): Promise<void> => {
    await axios.delete(`/v2/deletebanner/${bannerId}`)
}


export const useFetchBannerList = (params: ListAPIParams) => useQuery({ queryKey: ['banner_list', params?.page], queryFn: () => getBannerList(params) });

export const useAddbanner = (params: UseMutationFunctionParams) => {
    return useMutation({
        mutationFn: addBanner,
        ...params
    })
};

export const useDeletebanner = (params: UseMutationFunctionParams) => {
    return useMutation({
        mutationFn: deletebanner,
        ...params
    })
}