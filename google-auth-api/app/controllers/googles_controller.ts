import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
export default class GoogleController {

  async redirect({ ally }: HttpContext) {
    await ally.use('google').redirect()
  }

  async callback({ ally, auth, response, session }: HttpContext) {
    const google = ally.use('google')

    if (google.accessDenied()) {
      session.flash('error', 'You cancelled the login process.')
      return response.redirect('/login') 
    }

    if (google.stateMisMatch()) {
      session.flash('error', 'Request expired. Please try again.')
      return response.redirect('/login')
    }

    if (google.hasError()) {
      session.flash('error', 'Unable to login. Please try again.')
      return response.redirect('/login')
    }

    const googleUser = await google.user()

    let user = await User.query().where('google_id', googleUser.id).first()

    if (!user) {
      user = await User.query().where('email', googleUser.email!).first()

      if (user) {
        // Link Google account to existing user
        user.googleId = googleUser.id
        await user.save()
      } else {

        // Create a new user
        user = await User.create({
          googleId: googleUser.id,
          email: googleUser.email!,
          fullName: googleUser.name ?? googleUser.nickName ?? googleUser.email?.split('@')[0],
        })
      }
    }
    await auth.use('web').login(user) 

    session.flash('success', `Welcome back, ${user.fullName || user.email}!`)

    return response.redirect('http://localhost:5173') 
  }
}