# FindIt – Smart Lost & Found Portal

FindIt is a full-stack MERN web application designed to help users report, discover, and recover lost belongings through a centralized digital platform.

## Live Application

- **Frontend:** https://find-it-website-iflk.vercel.app
- **Backend:** https://findit-website-1.onrender.com
- **GitHub:** https://github.com/Priyanka-787/FindIt-website

## Problem Statement

People often lose valuable belongings in colleges, workplaces, and public places. Traditional lost and found methods are inefficient, making it difficult to connect owners with individuals who find their belongings.

## Proposed Solution

FindIt provides a centralized platform where users can report lost and found items, search existing reports, contact reporters, and manage their own listings.

## Key Features

- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Report lost and found items
- Image upload using Cloudinary
- Search items by title
- Filter items by type and category
- Pagination for item listings
- Detailed item information
- Contact item reporters through email
- Personal report management
- Update item status
- Delete personal reports
- Protected routes
- Input validation and error handling
- Responsive user interface

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcrypt |
| Image Storage | Cloudinary |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Version Control | Git, GitHub |
| AI Development Tool | Code0 VS Code Extension |

## System Architecture

    User
      |
      v
    React Frontend (Vercel)
      |
      v
    Express REST API (Render)
      |
      v
    Mongoose
      |
      v
    MongoDB Atlas

    React Frontend
      |
      v
    Cloudinary Image Storage

The React frontend communicates with the Express backend through REST APIs. The backend uses Mongoose to perform database operations in MongoDB Atlas.

Cloudinary stores uploaded item images, while the corresponding image URLs are stored in MongoDB.

## Project Structure

    FindIt/
    ├── client/
    │   ├── src/
    │   │   ├── components/
    │   │   ├── pages/
    │   │   ├── services/
    │   │   ├── App.jsx
    │   │   └── App.css
    │   └── package.json
    ├── server/
    │   ├── config/
    │   ├── controllers/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   ├── server.js
    │   └── package.json
    ├── screenshots/
    ├── .gitignore
    └── README.md

## Application Workflow

1. Users register or log in to their accounts.
2. Users report a lost or found item.
3. Item images are uploaded to Cloudinary.
4. Item details and image URLs are stored in MongoDB Atlas.
5. Other users browse, search, and filter available items.
6. Users contact reporters to recover their belongings.
7. Report owners manage, update, or delete their reports.

## API Endpoints

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | /api/health | Public | Check API and database health |
| POST | /api/auth/register | Public | Register a user |
| POST | /api/auth/login | Public | Authenticate a user |
| GET | /api/items | Public | Retrieve items |
| POST | /api/items | JWT | Create an item report |
| GET | /api/items/my | JWT | Retrieve personal reports |
| GET | /api/items/:id | Public | Retrieve item details |
| PATCH | /api/items/:id/status | JWT + Ownership | Update item status |
| DELETE | /api/items/:id | JWT + Ownership | Delete an item report |

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- MongoDB Atlas account
- Cloudinary account

### 1. Clone the Repository

    git clone https://github.com/Priyanka-787/FindIt-website.git
    cd FindIt-website

### 2. Backend Setup

    cd server
    npm install

Create a `.env` file inside the server directory.

    PORT=5000
    MONGODB_URI=your_mongodb_connection_string
    JWT_SECRET=your_secure_jwt_secret

Replace the placeholder values with your own MongoDB connection string and a strong JWT secret.

Start the backend:

    npm run dev

The backend will run at:

http://localhost:5000

### 3. Frontend Setup

Open another terminal from the project root directory.

    cd client
    npm install

For local development, configure the frontend API URLs to point to:

    http://localhost:5000/api

Configure Cloudinary cloud name and upload preset settings as required.

Start the frontend:

    npm run dev

Open the following URL in your browser:

http://localhost:5173

### 4. Production Build

To generate a production build of the frontend, run the following command from the project root:

    npm run build --prefix client

## Security

The application implements the following security measures:

- Password hashing using bcrypt.
- JWT-based authentication.
- Protected API endpoints.
- Report ownership verification.
- Server-side input validation.
- MongoDB ObjectId validation.
- Escaping user-provided search input.
- Environment variables for sensitive credentials.
- CORS configuration.
- Client-side image type and size validation.

Sensitive credentials should never be committed to the public GitHub repository.

## Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Image Storage | Cloudinary |

The frontend is deployed on Vercel, the backend is hosted on Render, and the database is managed using MongoDB Atlas.

The backend uses Render's free hosting plan, so the initial request may take longer after a period of inactivity.

## Application Screenshots

### Screenshot 1

![Screenshot 1](./screenshots/Screenshot%202026-12-12%20145255.png)

### Screenshot 2

![Screenshot 2](./screenshots/Screenshot%202026-12-12%20145335.png)

### Screenshot 3

![Screenshot 3](./screenshots/Screenshot%202026-12-12%20145445.png)

### Screenshot 4

![Screenshot 4](./screenshots/Screenshot%202026-12-12%20145510.png)

### Screenshot 5

![Screenshot 5](./screenshots/Screenshot%202026-12-12%20145546.png)

### Screenshot 6

![Screenshot 6](./screenshots/Screenshot%202026-12-12%20145601.png)

### Screenshot 7

![Screenshot 7](./screenshots/Screenshot%202026-12-12%20145607.png)

### Screenshot 8

![Screenshot 8](./screenshots/Screenshot%202026-12-12%20145616.png)

### Screenshot 9

![Screenshot 9](./screenshots/Screenshot%202026-12-12%20145753.png)

### Screenshot 10

![Screenshot 10](./screenshots/Screenshot%202026-12-12%20145830.png)

## AI Development Experience – Code0

The Code0 VS Code extension was used during the development, debugging, code review, and testing of FindIt.

Code0 assisted in understanding the application architecture, identifying potential issues, implementing targeted bug fixes, and validating application behavior.

### Activity 1: Application Architecture and Code Review

**Task:**

Analyze the MERN application architecture and identify potential bugs, security concerns, and code quality improvements.

**How Code0 Helped:**

- Reviewed frontend components, backend controllers, REST APIs, and MongoDB models.
- Analyzed JWT authentication and password hashing.
- Reviewed Cloudinary image uploads.
- Identified an ineffective retry button.
- Identified missing MongoDB ObjectId validation.
- Identified inaccurate database health reporting.
- Identified unescaped regular expression search input.
- Reported additional security and maintainability concerns.

**Independent Verification:**

Reviewed the reported findings and selected four specific bugs for improvement based on their relevance to the application.

**Outcome:**

Identified actionable improvements without modifying existing source files during the initial review.

### Activity 2: Bug Fixing and Code Improvements

**Task:**

Resolve four functional issues identified during the application review.

**How Code0 Helped:**

- Fixed the ineffective Try Again button so that it triggers a new item-fetch request.
- Added MongoDB ObjectId validation before database operations.
- Updated the health endpoint to report the actual MongoDB connection state.
- Escaped search input before using MongoDB regular expressions.
- Preserved the existing UI, application functionality, deployment URLs, and API response structure.

**Modified Files:**

- `client/src/pages/Items.jsx`
- `server/controllers/itemController.js`
- `server/server.js`

**Independent Verification:**

- Executed the React production build successfully.
- Verified backend syntax using Node.js.
- Confirmed that MongoDB connected successfully.
- Confirmed that the local backend started successfully.
- Reviewed the Git change summary.
- Committed the changes and merged the Code0 development branch into the main branch.

**Verification Commands:**

    npm run build --prefix client
    node --check server/server.js
    node --check server/controllers/itemController.js

**Outcome:**

Implemented targeted bug fixes while preserving the existing UI and application architecture. The updated source code was successfully merged into the main branch and deployed.

### Activity 3: API Testing and Validation

**Task:**

Review application functionality, API responses, authentication, and report ownership after the bug fixes.

**How Code0 Helped:**

- Executed read-only API checks and authentication validation requests.
- Verified registration validation using missing input fields.
- Tested login using invalid credentials.
- Tested protected endpoints without authentication tokens.
- Reviewed registration, login, item creation, status updates, and deletion logic.
- Verified ownership restrictions through source code review.
- Identified differences between the deployed API and updated local source code.
- Executed frontend lint checks.
- Documented remaining warnings and testing limitations.

**Independent Verification:**

- Confirmed the production build.
- Confirmed backend syntax checks.
- Verified local MongoDB connectivity.
- Verified successful deployment on Render.
- Independently checked the deployed database health endpoint.
- Verified the invalid item ID error response.
- Verified the deployed response for regex-sensitive search input.

**Outcome:**

Successfully deployed the corrected code and verified the updated API responses. Code0 helped identify deployment differences, validate application behavior, and document remaining limitations.

## Testing and Validation

The application was evaluated using production builds, backend syntax checks, API requests, frontend lint checks, and source code review.

### Test Results

| Test Case | Result |
|---|---|
| React production build | Passed |
| Backend server syntax validation | Passed |
| Item controller syntax validation | Passed |
| MongoDB connection | Passed |
| Local backend startup | Passed |
| Deployed API health endpoint | Passed |
| Registration with missing fields | Passed |
| Login with invalid credentials | Passed |
| Personal reports without JWT | Passed |
| Item creation without JWT | Passed |
| Status update without JWT | Passed |
| Item deletion without JWT | Passed |
| Valid but nonexistent item ID | Passed |
| Frontend lint | Passed with four warnings |
| Malformed item ID | Passed – Correct error response verified |
| Regex-sensitive search | Passed – Deployed API response verified |
| Report ownership protection | Verified through code review |

### Final Deployment Verification

**Database Health Check**

Endpoint:

https://findit-website-1.onrender.com/api/health

Actual response:

    {
      "success": true,
      "message": "FindIt server is running",
      "database": "Connected"
    }

Result: The backend is running and MongoDB is connected.

**Invalid ObjectId Validation**

Endpoint:

https://findit-website-1.onrender.com/api/items/invalid123

Actual response:

    {
      "success": false,
      "message": "Invalid item ID"
    }

Result: The deployed API returns the expected validation error message.

**Regex-Sensitive Search Validation**

Endpoint:

https://findit-website-1.onrender.com/api/items?search=%2E%2A

Actual response:

    {
      "success": true,
      "count": 0,
      "totalItems": 0,
      "currentPage": 1,
      "totalPages": 0,
      "items": []
    }

Result: The response is consistent with treating regex-sensitive search input as literal text rather than a wildcard.

### Testing Limitations

Successful authenticated registration, login, item creation, status updates, deletion, ownership denial using valid JWTs, and Cloudinary uploads were not executed during the Code0 testing session because an isolated test database was unavailable.

Production database records were not modified during the Code0 testing session.

The final deployment checks verified response bodies. HTTP status codes were not independently rechecked after deployment.

## Known Limitations

- The Render free-tier backend may experience cold-start delays.
- JWT tokens are currently stored in browser localStorage.
- Cloudinary images are not automatically deleted when reports are removed.
- Unsigned Cloudinary uploads require appropriate upload preset restrictions.
- Reporter email addresses are available for contact purposes.
- Application-level authentication rate limiting is not currently implemented.
- Four non-blocking frontend lint warnings remain.
- Automated unit and integration test suites are not currently implemented.

## Future Enhancements

- AI-powered lost and found item matching.
- Automatic matching notifications.
- Location-based item discovery.
- In-app messaging.
- Administrative dashboard.
- Email verification and password recovery.
- Automated unit and integration testing.
- Improved authentication and rate limiting.
- Secure image uploads and asset lifecycle management.

## Developer

**Kora Dhana Priyanka**

B.Tech – Computer Science and Engineering

KL University

- **GitHub:** https://github.com/Priyanka-787
- **LinkedIn:** https://www.linkedin.com/in/dhana-priyanka-kora-237ba1345/

## Assessment

Developed as part of the Frigga Cloud Software Developer Intern MERN Stack Assessment.

This project demonstrates practical full-stack development, problem-solving, AI-assisted development, debugging, API testing, database integration, and cloud deployment.

## Conclusion

FindIt provides a practical digital solution for reporting and recovering lost belongings.

The project demonstrates the integration of React, Node.js, Express.js, MongoDB Atlas, JWT authentication, and Cloudinary within a deployed full-stack application.

The Code0 VS Code extension contributed to application understanding, bug identification, targeted code improvements, and testing. The implemented changes were independently checked through production builds, syntax validation, database connectivity checks, and deployed API response verification.

FindIt serves as a functional foundation for a scalable lost and found management platform.