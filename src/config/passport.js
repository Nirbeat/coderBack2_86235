import passport from "passport";
import { validatePassword, cookieExtractor } from "../utils.js";
import { userModel } from "../model/usersModel.js";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as GithubStrategy } from "passport-github2";
import { Strategy as JWTSTrategy, ExtractJwt } from "passport-jwt";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";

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
        }));

    passport.use("github", new GithubStrategy(
        {
            clientID: "Ov23liXn2YtWjulP0FyC",
            clientSecret: "e8aea96abe5b0eb869f8353f4535d3b27036e1e2",
            callbackURL: "http://localhost:3000/api/sessions/github-login"
        },
        async (accesToken, refreshToken, profile, done) => {
            const { _json: userData } = profile;
            if (userData.email == null) {
                userData.email = userData.id + "@github.com";
                const user = await userModel.findOne({ email: userData.email });
                if (user) {
                    return done(null, user);
                } else {
                    const user = await userModel.create({
                        name: userData.login,
                        email: userData.email,
                        password: "01234567890"
                    });
                    return done(null, user);
                }
            }
        }
    ));

    passport.use("google", new GoogleStrategy(
        {
            clientID: "1070993828040-9hccf0lfbasi4ficjiln000rlnv6b344.apps.googleusercontent.com",
            clientSecret: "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",
            callbackURL: "http://localhost:3000/api/sessions/google"
        },
        async (accesToken, refreshToken, profile, done) => {
            const { _json: userData } = profile;
            const user = await userModel.findOne({ email: userData.email });
            if (user) {
                return done(null, user);
            } else {
                const user = await userModel.create({
                    name: userData.email,
                    email: userData.email,
                    password: "01234567890"
                });
                return done(null, user);

            }
        }
    ));

    passport.use("jwt", new JWTSTrategy({
        secretOrKey: "soyelsecretodeltoken",
        jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor])
    },
        async (payload, done) => {
            try {
                return done(null, payload);
            } catch (error) {
                return done(error, false);
            }
        }));
}