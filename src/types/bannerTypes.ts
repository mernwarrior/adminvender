export interface BannerData {
    _id: string;
    image: string;
    type: string;
    sortOrder: number;
    createdAt: string;
    __v: number;
}

export type ListAPIParams = {
    page: number;
    limit: number;
    keyword?: string
}

export interface BannerListAPIResponse {
    success: boolean;
    page: number;
    pages: number;
    count: number;
    totalCount: number;
    data: BannerData[];
}

export type AddBannerpayload = {
    type: "mainbanner" | "minibanner" | string;
    sortOrder: number;
    position: "left" | "right" | string;
    image: any
}
