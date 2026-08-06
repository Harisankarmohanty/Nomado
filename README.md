# Nomado

Nomado is a full-stack travel listings web application that allows users to browse, create, edit, and review travel accommodations.

## Overview

Nomado is built with Express, MongoDB, EJS templates, and Passport.js authentication. It supports image uploads via Cloudinary, location geocoding with Mapbox, and user-generated reviews.

## Key Features

- User registration and login with Passport.js
- Secure session management and flash notifications
- Browse listings by category and search by destination or country
- Create listings with image uploads stored in Cloudinary
- Edit and delete listings by the listing owner
- Leave reviews and delete reviews as the review author
- Map display powered by Mapbox showing listing location
- Server-side validation using Joi
- Error handling and custom 404/error pages

## Tech Stack

- Backend: Node.js, Express
- Templating: EJS, ejs-mate
- Database: MongoDB with Mongoose
- Authentication: Passport.js, passport-local, passport-local-mongoose
- File Uploads: multer, multer-storage-cloudinary, Cloudinary
- Geocoding: Mapbox SDK
- Styling: Bootstrap 5

## Required Environment Variables

Create a `.env` file in the project root with:

```env
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_KEY_SECRET=your_cloudinary_api_secret
MAP_TOKEN=your_mapbox_access_token
```

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start MongoDB locally.
3. Create a `.env` file using the required variables above.
4. Run the application:
   ```bash
   node app.js
   ```
5. Open the app in your browser:
   ```
   http://localhost:8080
   ```

## Database

The app connects to MongoDB at:

```js
mongodb://127.0.0.1:27017/nomado
```

If you want to use a different database, update the connection string in `app.js`.

## Routes

- `/listings` – view all listings
- `/listings/search?q=...` – search by destination or country
- `/listings/new` – create a new listing (authenticated)
- `/listings/:id` – view listing details
- `/listings/:id/edit` – edit a listing (owner only)
- `/listings/:id/reviews` – add a review (authenticated)
- `/signup` – create a new account
- `/login` – login to your account
- `/logout` – logout

## Notes

- The project currently uses a local MongoDB database.
- The front-end is server-rendered using EJS rather than React.
- Cloudinary is used for image management, and Mapbox is used for location display.

## License

This project is licensed under the Apache License 2.0.
