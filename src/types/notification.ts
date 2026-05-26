export interface NotificationUser {
  _id: string;
  firstName: string;
  email: string;
  userName: string;
}

export interface Notification {
  _id: string;
  userId: string;
  message: string;
  isRead: boolean;
  forAll: boolean;
  createdAt: string;
  updatedAt: string;
  users: NotificationUser;
}

export interface NotificationResponse {
  message: string;
  status: string;
  data: Notification[];
  totalCount: number;
  currentCount: number;
}