const mongoose = require("mongoose");

const dns = require("dns");

dns.setServers([
    '1.1.1.1',
    '8.8.8.8',
])

const databaseConnection = () => {
    mongoose.connect(process.env.MONGODB_URI)
        .then((data) => {
            console.log(`Database is connected with ${data.connection.host}`);

        }).catch((err) => console.log(err))
}


module.exports = databaseConnection;