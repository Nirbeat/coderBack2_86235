export class UserSessionData {
    constructor(user) {
        return {
            name: user.name,
            email: user.email,
            role: user.role
        }
    }
}