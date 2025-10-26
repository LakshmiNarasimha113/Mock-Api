# MockAPI Clone

## Project Overview
**MockAPI Clone** is a frontend-only tool that lets you simulate a simple mock API service. It allows users to create projects, define resources with custom fields, generate fake data, and view API endpoints—all directly in the browser.  

This project is built using **HTML, CSS, and JavaScript**, with **localStorage** used to temporarily store user data. The main idea is to give developers and testers a lightweight way to create mock APIs without needing a backend server.

## Features (Frontend Version)
- **User Authentication Simulation**: Sign up and login using browser storage.  
- **Project Management**:
  - Create new projects with an API prefix.
  - View a dashboard with all your projects.
- **Resource Management**:
  - Add resources and define fields (string, integer, boolean, date).
  - Edit or delete resources at any time.
- **Fake Data Generation**:
  - Generate JSON fake data for each resource.
- **API Endpoints Display**:
  - Shows the API endpoint URL for each resource.
- **Clean and Modern UI**:
  - Responsive layout with gradients, shadows, and smooth animations.
- **Logout Functionality**: Clear session and return to login page.

## Future Plans
- **Backend Integration**:
  - Store projects, resources, and users in a real database.
  - Implement proper authentication and sessions.
- **Dynamic API Responses**:
  - Serve real responses from a backend server for each endpoint.
- **Additional Features**:
  - User roles (admin, viewer).  
  - Import/export projects and resources.  
  - More field types and data validation.
- **UI Improvements**:
  - Dark mode support.  
  - Drag-and-drop management of resources and fields.  
  - Fully mobile-responsive design.

## Tech Stack
- **Frontend**: HTML, CSS, JavaScript  
- **Storage**: Browser `localStorage` (temporary)  
- **Future Backend**: Node.js, Express, MongoDB  

---


## Screenshots

### Login Page
![Login Page](images/login.PNG)

### Dashboard
![Dashboard](images/dashboard.PNG)

### Data Popup
![Popup](images/data.PNG)

### Endpoint_URL
![Endpoint_URL](images/endpoint_url.PNG)

### Resource
![resource](images/resource.PNG)


