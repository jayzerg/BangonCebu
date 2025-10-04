# Map Navigation Backend

This is the backend server for the Map Navigation Help App. It uses Node.js, Express, and MongoDB to store and share location pins between users.

## Prerequisites

1. Node.js (version 14 or higher)
2. MongoDB (running locally or remote instance)
3. MongoDB Compass (for database viewing)

## Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## MongoDB Setup

1. Make sure MongoDB is running on your system
2. Update the MongoDB connection string in the [.env](file:///c%3A/qwen3/map-navigation-app/backend/.env) file if needed:
   ```
   MONGODB_URI=mongodb://localhost:27017/mapnavigation
   ```

3. The application will automatically create a database called `mapnavigation` and a collection called `pins`

## Running the Server

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on port 3000 by default (http://localhost:3000).

## API Endpoints

### Get all pins
```
GET /api/pins
```

### Create a new pin
```
POST /api/pins
```
Body:
```json
{
  "latitude": 40.7128,
  "longitude": -74.0060,
  "message": "Need help here",
  "userId": "anonymous"
}
```

### Update a pin
```
PUT /api/pins/:id
```

### Delete a pin
```
DELETE /api/pins/:id
```

### Health check
```
GET /api/health
```

## Using MongoDB Compass

1. Open MongoDB Compass
2. Connect to your MongoDB instance (mongodb://localhost:27017 by default)
3. You should see the `mapnavigation` database
4. Inside the database, you'll find the `pins` collection with all shared pins

## File Structure

- [server.js](file:///c%3A/qwen3/map-navigation-app/backend/server.js): Main server file with API endpoints
- [package.json](file:///c%3A/qwen3/map-navigation-app/backend/package.json): Project dependencies and scripts
- [.env](file:///c%3A/qwen3/map-navigation-app/backend/.env): Environment variables (MongoDB connection string)
- [README.md](file:///c%3A/qwen3/map-navigation-app/backend/README.md): This file

## Troubleshooting

### MongoDB Connection Issues
1. Make sure MongoDB is running
2. Check the connection string in [.env](file:///c%3A/qwen3/map-navigation-app/backend/.env)
3. Verify MongoDB is accessible on the specified port

### Port Conflicts
Change the PORT value in [.env](file:///c%3A/qwen3/map-navigation-app/backend/.env) if port 3000 is already in use.

### CORS Issues
The server is configured to accept requests from any origin. If you encounter CORS issues, check the `cors()` middleware in [server.js](file:///c%3A/qwen3/map-navigation-app/backend/server.js).