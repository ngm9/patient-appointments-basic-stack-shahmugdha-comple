### Task Overview
This repository contains a simple healthcare demo for managing patient appointments. The application is already structured as a full-stack app with a React frontend, a Node.js/Express backend, and a MongoDB database pre-seeded with sample patients and appointments. Right now, the React UI displays hardcoded mock data, and the Express controllers return mock JSON instead of querying MongoDB. Your task is to connect the React components to the real API and replace the mock data in the Express controllers with real MongoDB queries using Mongoose.

### Objectives
- Replace mock/hardcoded data in Express controllers with real Mongoose queries using `find()`, `save()`, and `findByIdAndUpdate()` so that appointment data comes from MongoDB.
- Wire React components to the live backend API so the UI displays real MongoDB data instead of hardcoded arrays.
- Implement basic loading and error handling in the React frontend when making API calls.
- Add a single-field MongoDB index on the most frequently queried field so lookups by patient are efficient.
- Ensure the full data flow works end-to-end: MongoDB → Express API → React UI.

### How to Verify
- Open the React UI in your browser and confirm that the appointments list is populated from MongoDB rather than the hardcoded mock array.
- Use a MongoDB client to inspect the `healthcare` database and verify that appointments are present in the `appointments` collection and are updated/created when you use the UI or call the API.
- Test each API endpoint using Postman or `curl`:.
- `GET /api/patients/:id/appointments` returns the correct JSON array for an existing patient ID.
- `POST /api/patients/:id/appointments` creates a new appointment document and returns it.

### Helpful Tips
- Consider how Mongoose's `find()`, `findById()`, `save()`, and `findByIdAndUpdate()` methods can replace the mock arrays returned from the current controller stubs.
- Consider what fields need to be sent in the request body for the POST and PATCH endpoints.
- Explore the existing Mongoose models in `backend/src/models/ModelName.js` to understand the available fields, their types, and which field is used most often in queries (such as `patientId`).
- Explore the route definitions in `backend/src/routes/api.js` to see how URLs map to controller functions.
- Think about how React's `useEffect` hook can trigger data fetching when the appointments page first loads or when the user submits the "Load Appointments" form.
