import { v2 as cloudinary } from "cloudinary"

import { config } from 'dotenv'

config()

cloudinary.config({
    api_key: process.env.API_KEY_CLOUDINARY,
    api_secret: process.env.API_SECRET_CLOUDINARY,
    cloud_name: process.env.CLOUD_NAME_CLOUDINARY
})

export default cloudinary