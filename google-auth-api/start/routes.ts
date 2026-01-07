/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import AuthController from '#controllers/auth_controller'
import GoogleController from '#controllers/googles_controller'
import router from '@adonisjs/core/services/router'

router.get('/', async () => {
  return {
    hello: 'world',
  }
})

router.group(()=>{
  router.get('/me', [AuthController, 'me'])
  router.post('/logout', [AuthController, 'logout'])
}).prefix('/api')

router.group(() => {
  router.get('/google', [GoogleController, 'redirect'])
  router.get('/google/callback', [GoogleController, 'callback'])
}).prefix('/auth')