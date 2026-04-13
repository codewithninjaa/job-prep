const {Router}=require('express')
const authController=require('../controllers/auth.controller')
const authMiddleware=require('../middleware/auth.middleware')


const authRouter=Router()
/**
 * @route post /api/auth/register
 * @description register a new user
 * @access public
 */

authRouter.post('/register',authController.registerUserController)

/**
 * @route post /api/auth/login
 * @description login
 * @access public
 */

authRouter.post('/login',authController.loginUserController)


/**
 * @route get /api/auth/logout
 * @description clear token from user cookie and add the token in blacklisting
 * @access public
 */

authRouter.post('/logout',authController.logoutUserController)

/**
 * @route get /api/auth/get-me
 * @description get the current logged in details
 * @access private
 */

authRouter.get("/get-me",authMiddleware.authUser,authController.getMeController)



module.exports=authRouter