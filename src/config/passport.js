import passport from "passport";
import { validatePassword } from "../utils.js";
import { userModel } from "../model/usersModel.js";
import { Strategy as LocalStrategy } from "passport-local";

export function initializePassport() {

    passport.use("register", new LocalStrategy(
        {
            passReqToCallback: true,
            usernameField: "email",
            passwordField: "password",
            session: true
        },
        async (req, username, password, done) => {
            try {
                const user = req.body;
                const userExists = await userModel.findOne({ email: username });
                console.log(userExists)
                if (userExists == null) {
                    const newUser = await userModel.create(user);
                    return done(null, newUser);
                } else {
                    console.log("usuario ya existente")
                    return done(null, false);
                }
            } catch (error) {
                return done(error, false)
            }
        }
    )
    );

    passport.use("login", new LocalStrategy(
        {
            usernameField: "email",
            passwordField: "password",
            session: true
        },
        async (username, password, done) => {
            try {
                const user = await userModel.findOne({ email: username });
                if (user == null) {
                    return done(null, false)
                }
                else {
                    if (validatePassword(password, user.password)) {
                        return done(null, user)
                    } else {
                        throw new Error("credenciales invalidas");
                    }
                }
            } catch (error) {
                return done(error, false);
            }
        }))

    // solo cuando se utiliza sesiones
    passport.serializeUser((user, done) => {
        done(null, user._id);
    });
    passport.deserializeUser(async (id, done) => {
        let user = await userModel.findById(id);
        user = {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
        done(null, user);
    });
}