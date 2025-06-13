import { LoggedInUser, User } from "@shared/types";
export interface IProfileService {
    getCurrentUserProfile(): Promise<LoggedInUser | undefined>;
    getUserProfile(userId: number): Promise<LoggedInUser | undefined>;
    updateUserProfile(userId: number, userData: Partial<User>): Promise<LoggedInUser | undefined>;
    updateCurrentUserProfile(userData: Partial<User>): Promise<LoggedInUser | undefined>;
}
