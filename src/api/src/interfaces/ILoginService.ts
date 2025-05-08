@Interface
export abstract class ILoginService {
    public abstract createSession(userId: number): Promise<string | undefined>;
    public abstract getUserByUsernameAndPassword(username?: string, password?: string): Promise<number | undefined>;
}
