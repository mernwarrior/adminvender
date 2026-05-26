export interface Blog {
  _id: string
  name: string
  description: string
  date: string
  type: string
  image: string
  link: string
  youtubelink: string
  sortorder: number
}

export interface BlogListResponse {
  data: Blog[]
  totalCount: number
}

export interface AddBlogPayload {
  name: string
  description: string
  date: string
  type: string
  image?: string
  link: string
  youtubelink: string
  sortorder: number
}

export interface EditBlogPayload extends AddBlogPayload {
  name: string
  description: string
  date: string
  type: string
  image?: string
  link: string
  youtubelink: string
  sortorder: number
  _id: string
  query?: string // Make 'query' optional
}

export interface DeleteBlogPayload {
  _id: string
}

export interface BlogApiParams {
  search?: string
  page: number
  limit: number
}


