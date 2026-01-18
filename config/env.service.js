
import dotenv from 'dotenv'
dotenv.config({ path: "./config/.env" })

let databaseName = process.env.DB_NAME
let dataBasePassword = process.env.DB_PASSWORD
let databaseUser = process.env.DB_USER
export { dataBasePassword, databaseName, databaseUser }