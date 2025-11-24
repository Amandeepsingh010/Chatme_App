const { register, login, setAvatar, getAllusers } = require('../Controller/userController');
const router = require('express').Router();

router.post('/register', register);
router.post('/login', login);
router.post('/setAvatar/:id', setAvatar);
router.get('/allusers/:id', getAllusers);

module.exports = router;