import type { HttpContext } from '@adonisjs/core/http'

export default class AuthController {
  async me({ auth }: HttpContext) {
    await auth.use('web').check()

    const user = auth.use('web').user!
    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      googleId: user.googleId,
    }
  }

  async logout({ auth, response }: HttpContext) {
    await auth.use('web').logout()
    response.redirect('http://localhost:5173/')
  }
}