
# FindIt – Smart Lost & Found Portal

FindIt is a full-stack MERN web application designed to help users report, discover, and recover lost belongings through a centralized digital platform.

## Live Application

- Frontend: https://find-it-website-iflk.vercel.app
- Backend: https://findit-website-1.onrender.com
- GitHub: https://github.com/Priyanka-787/FindIt-website

## Problem Statement

People often lose valuable belongings in colleges, workplaces, and public places. Traditional lost and found methods are inefficient, making it difficult to connect owners with individuals who find their belongings.

## Proposed Solution

FindIt provides a centralized platform where users can report lost and found items, search existing reports, contact reporters, and manage their own listings.

## Key Features

- User registration and login
- Secure JWT-based authentication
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

## Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Authentication | JWT, bcrypt |
| Image Storage | Cloudinary |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |
| Version Control | Git, GitHub |

## System Architecture

User → React Frontend → Express REST API → MongoDB Atlas

Cloudinary is used for storing uploaded item images.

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
    ├── .gitignore
    └── README.md

## Application Workflow

1. Users register or log in to their accounts.
2. Users report a lost or found item.
3. Item details are stored in MongoDB Atlas.
4. Uploaded images are stored in Cloudinary.
5. Other users browse, search, and filter available items.
6. Users contact reporters to recover their belongings.
7. Report owners manage and update their item status.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/health | Check API health |
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Authenticate a user |
| GET | /api/items | Retrieve items |
| POST | /api/items | Create an item report |
| GET | /api/items/my | Retrieve personal reports |
| GET | /api/items/:id | Retrieve item details |
| PATCH | /api/items/:id/status | Update item status |
| DELETE | /api/items/:id | Delete an item report |

## Installation and Setup

### 1. Clone the Repository

    git clone https://github.com/Priyanka-787/FindIt-website.git
    cd FindIt-website

### 2. Backend Setup

    cd server
    npm install

Create a .env file inside the server directory.

    PORT=5000
    MONGODB_URI=your_mongodb_connection_string
    JWT_SECRET=your_secure_jwt_secret

Start the backend:

    npm run dev

### 3. Frontend Setup

Open another terminal:

    cd client
    npm install

For local development, configure the frontend API URL to point to http://localhost:5000/api and configure Cloudinary upload settings as required.

Start the frontend:

    npm run dev

Open http://localhost:5173 in your browser.

## Security

- Password hashing
- JWT authentication
- Protected API endpoints
- Report ownership verification
- Server-side input validation
- Environment variables for sensitive credentials
- CORS configuration

## Deployment

The frontend is deployed on Vercel, the backend is hosted on Render, and the database is managed using MongoDB Atlas.

The backend uses Render's free hosting plan, so the initial request may take longer after a period of inactivity.

## Future Enhancements

- AI-powered lost and found item matching
- Automatic matching notifications
- Location-based item discovery
- In-app messaging
- Administrative dashboard

## Developer

**Kora Dhana Priyanka**

B.Tech – Computer Science and Engineering  
KL University

- GitHub: https://github.com/Priyanka-787
- LinkedIn: https://www.linkedin.com/in/dhana-priyanka-kora-237ba1345/

## Assessment

Developed as part of the Frigga Cloud Software Developer Intern MERN Stack Assessment.

## Conclusion

FindIt demonstrates practical full-stack development through authentication, REST API integration, database management, cloud image storage, and application deployment.

## Application Screenshots

![Screenshot 1](./screenshots/Screenshot%202026-12-12%20145255.png)

![Screenshot 2](./screenshots/Screenshot%202026-12-12%20145335.png)

![Screenshot 3](./screenshots/Screenshot%202026-12-12%20145445.png)

![Screenshot 4](./screenshots/Screenshot%202026-12-12%20145510.png)

![Screenshot 5](./screenshots/Screenshot%202026-12-12%20145546.png)

![Screenshot 6](./screenshots/Screenshot%202026-12-12%20145601.png)

![Screenshot 7](./screenshots/Screenshot%202026-12-12%20145607.png)

![Screenshot 8](./screenshots/Screenshot%202026-12-12%20145616.png)

![Screenshot 9](./screenshots/Screenshot%202026-12-12%20145753.png)

![Screenshot 10](./screenshots/Screenshot%202026-12-12%20145830.png)


## AI Development Experience – Code0

The Code0 VS Code extension was used during the development, debugging, code review, and testing of FindIt.

### Activity 1: Application Architecture and Code Review

**Task:** Analyze the MERN application architecture and identify potential bugs and security concerns.

**How Code0 Helped:**
- Reviewed frontend components, backend controllers, REST APIs, and MongoDB models.
- Analyzed JWT authentication and Cloudinary image uploads.
- Identified functional bugs, security concerns, and code quality improvements.

**Independent Verification:** Reviewed the reported findings and selected four specific bugs for improvement.

**Outcome:** Identified actionable improvements without modifying existing source files.

### Activity 2: Bug Fixing and Code Improvements

**Task:** Resolve four functional issues identified during the code review.

**How Code0 Helped:**
- Fixed the ineffective Try Again button.
- Added MongoDB ObjectId validation.
- Updated the health endpoint to report the actual database connection state.
- Escaped search input before using MongoDB regular expressions.

**Modified Files:**
- `client/src/pages/Items.jsx`
- `server/controllers/itemController.js`
- `server/server.js`

**Independent Verification:**
- Executed the React production build successfully.
- Verified backend syntax using Node.js.
- Confirmed that MongoDB connected successfully and the local server started.

**Outcome:** Implemented targeted improvements while preserving the existing UI and application architecture.

### Activity 3: API Testing and Validation

**Task:** Review application functionality, API responses, authentication, and report ownership.

**How Code0 Helped:**
- Executed read-only API checks and authentication validation requests.
- Reviewed registration, login, item creation, status updates, and deletion logic.
- Verified ownership restrictions through source code review.
- Identified differences between the deployed API and updated local source code.
- Executed frontend lint checks.

**Independent Verification:** Confirmed the production build, backend syntax checks, and local database connectivity.

**Outcome:** Identified remaining deployment verification requirements and documented testing limitations.

## Testing and Validation

| Test Case | Result |
|---|---|
| React production build | Passed |
| Backend syntax validation | Passed |
| MongoDB connection | Passed |
| Local backend startup | Passed |
| API health endpoint | Passed |
| Registration with missing fields | Passed |
| Login with invalid credentials | Passed |
| Protected routes without JWT | Passed |
| Valid but nonexistent item ID | Passed |
| Frontend lint | Passed with four warnings |
| Malformed item ID | Fixed locally; deployment retest required |
| Regex-sensitive search | Fixed locally; deployment retest required |
| Report ownership protection | Verified through code review |

Successful authenticated workflows and Cloudinary uploads were not executed during the Code0 testing session because an isolated test database was unavailable.

## Known Limitations

- The Render free-tier backend may experience cold-start delays.
- JWT tokens are currently stored in browser localStorage.
- Cloudinary images are not automatically deleted when reports are removed.
- Reporter email addresses are available for contact purposes.
- Application-level authentication rate limiting is not currently implemented.
- Four non-blocking frontend lint warnings remain.
- Automated unit and integration test suites are not currently implemented.

## Future Enhancements

- Email verification and password recovery.
- Automated unit and integration testing.
- Improved authentication and rate limiting.
- Secure image upload and asset lifecycle management.
- Intelligent matching of lost and found items.