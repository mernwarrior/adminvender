import { useQuery } from "@tanstack/react-query";
import axiosInstance from "src/configs/axios.config";
import { KycPrizeResponse } from "src/types/KycPrizeType";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const fetchKycPrizes = async (page: number,limit: number,ticketNo: string,status: string): Promise<KycPrizeResponse> => {
  const res = await axiosInstance.get("/kyc/prize", {params: {page,limit,ticketNo,status, },});
  return res.data;
};



const updateKycStatus = async ({ id,status,}: {id: string;status: string;}) => {
  const res = await axiosInstance.patch(`/kyc/approve/${id}`, {status,});
  return res.data;
};

const adminApprove = async ({ raffleId, action, adminNote }: { raffleId: string; action: string; adminNote: string }) => {
  const res = await axiosInstance.patch(`/kyc/admin-review/${raffleId}`, { action, adminNote  });
  return res.data;
};


// QueryHooks

export const useKycPrizes = ( page: number,limit: number,ticketNo: string,status: string
) => {return useQuery({queryKey: ["kyc-prizes", page, limit, ticketNo, status],queryFn: () => fetchKycPrizes(page, limit, ticketNo, status),
    // keepPreviousData: true,
  });
};

export const useUpdateKyc = () => { const queryClient = useQueryClient();
  return useMutation({  mutationFn: updateKycStatus,onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["kyc-prizes"] });
    },
  });
};
export const useUpdateAdminApprove = () => { const queryClient = useQueryClient();
  return useMutation({  mutationFn: adminApprove,onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["kyc-prizes"] });
    },
  });
};