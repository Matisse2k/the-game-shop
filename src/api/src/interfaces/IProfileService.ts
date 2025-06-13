import { LoggedInUser, User } from "@shared/types";

export interface IProfileService {
    getUserProfile(userId: number): Promise<LoggedInUser | undefined>;
    updateUserProfile(userId: number, userData: Partial<User>): Promise<LoggedInUser | undefined>;
}
