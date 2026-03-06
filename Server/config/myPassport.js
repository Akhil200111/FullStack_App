import passport from "passport";
import {Strategy as GoogleStrategy} from 'passport-google-oauth20'
import User from "../models/User.js"



export default (app) => {

    // serialzerUser() : store user in session
    passport.serializeUser((user, done) => {
         done(null, user.id)
    })

    // deserializerUser() : get user from session
    passport.deserializeUser(async (id, done) => {
        try {
            const user = await User.findById(id)
            done(null, user)
        } catch (error) {
            done(error)
        }

    })

    passport.use(
        new GoogleStrategy(
            {
                clientID: process.env.GOOGLE_CLIENT_ID,
                clientSecret: process.env.GOOGLE_CLIENT_SECRET,
                callbackURL: process.env.GOOGLE_CALLBACK_URL,
                scope: ['profile', 'email']
            },
            async (accessToken, refreshToken, profile, done) => {
                try {
                    
                    const email = profile.emails[0].value 
                    

                     let user = await User.findOne({Email: email})
        
                     if(!user) {
                        user = await User.create({
                            Name: profile.displayName || "User",
                            Email: profile.emails[0].value,
                            ProfilePicture: profile.photos[0]?.value || null,
                            isVerified: true,
                        });
                         return done(null, user)
                     }  
                     
                    

                } catch (error) {
                    console.log(error);
                }
            }
        )
    )

    app.use(passport.initialize())
    app.use(passport.session())
}