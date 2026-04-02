const User = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.createUser = async (req, res) => {
    try {
        const { name, password, email, role, phone } = req.body;
        
        // check existing email
        const existingUser = await User.findOne({email});
        if(existingUser) {
            return res.status(400).json({ message: 'User with Email Already exist'});
        }

        const existingPhone = await User.findOne({phone});
        if(existingPhone){
            return res.status(400).json({ message: 'User with Same phone Number Already exist' });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 10)

        const user = await User.create({
            name,
            password: passwordHash,
            email,
            role,
            phone
        });

        res.status(200).json({ message: 'User Created Successfully'})


    } catch(err) {
        res.status(500).json({ message: 'Unable to create user'})
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password} = req.body;

        const user = await User.findOne({ email });
        if(!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        //  Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Generate token
        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}