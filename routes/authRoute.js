const express = require('express')
const router = express.Router()
const { register, login, updateUser } = require('../controllers/authController')
const authenticateUser = require('../middleware/authentication');
const testUser = require('../middleware/testUser');

// rate limiter 
const rateLimiter = require('express-rate-limit');

const apiLimiter = rateLimiter({
	windowMs: 15 * 60 * 1000, // 15 minutes
	limit: 10, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
	standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
	ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
	// store: ... , // Redis, Memcached, etc. See below.
  message: {
    msg: 'Too many requests from this IP, please try again after 15 minutes.'
  }
})


router.post('/register', apiLimiter, register)
router.post('/login', apiLimiter, login)
router.patch('/updateUser', authenticateUser, testUser, updateUser);

module.exports = router
