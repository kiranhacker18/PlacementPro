const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
require('dotenv').config();

async function test() {
    await mongoose.connect(process.env.MONGODB_URI);
    const User = require('./models/User');
    const user = await User.findOne({ email: 'admin@gmail.com' });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    try {
        const [r1, r2, r3] = await Promise.all([
            fetch('http://localhost:5000/api/interviews', { headers: { Authorization: `Bearer ${token}` } }),
            fetch('http://localhost:5000/api/drives', { headers: { Authorization: `Bearer ${token}` } }),
            fetch('http://localhost:5000/api/students', { headers: { Authorization: `Bearer ${token}` } })
        ]);
        console.log("Inteviews status:", r1.status);
        console.log("Drives status:", r2.status);
        console.log("Students status:", r3.status);
        if (!r3.ok) console.log(await r3.text());

    } catch (err) {
        console.error("FAIL:", err.message);
    }
    process.exit(0);
}
test();
