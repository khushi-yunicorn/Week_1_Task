import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

export default class GoogleSignupsController {

    async store({ request, auth }: HttpContext) {
        const { email, name, googleId } = request.only([
            'email',
            'name',
            'googleId',
        ])

        if (!email || !googleId) {
            return { error: 'Invalid Google data' }
        }

        let user = await User.findBy('email', email)

        if (!user) {
            user = await User.create({
                email,
                name: name,
                provider: 'google',
                providerId: googleId,
            })
        }

        const token = await auth.use('api').createToken(user)
        // console.log(token);

        return {
            user,
            token: token.value!.release(),
        }
    }

    async me({ auth }: HttpContext) {
        await auth.authenticate()
        console.log("ME", auth.user);
        return auth.user
    }
}