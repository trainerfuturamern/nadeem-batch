const app = require("./app");
const dotenv = require("dotenv");
const databaseConnection = require("./config/databseConnection");

dotenv.config({path:'./config/.env'});
databaseConnection();


app.listen(process.env.PORT, ()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
    
});