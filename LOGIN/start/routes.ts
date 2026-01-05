/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import GoogleSignupsController from '#controllers/google_signups_controller'
import { middleware } from './kernel.js'


router.get('/', async () => {
  return {
    hello: 'world',
  }
})

router.post('/auth/google', [GoogleSignupsController, 'store'])

router.get('/me', [GoogleSignupsController, 'me']).use(middleware.auth())