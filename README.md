# Sadaora Frontend

The frontend for the Sadaora Starter App, built with React, TypeScript, and Material-UI.

## Features

- **Authentication**: Login/signup forms
- **Profiles**: View and edit user profiles
- **Feed**: Browse user profiles
- **Follow System**: Follow/unfollow users
- **Like System**: Like/unlike profiles
- **Posts**: Create, view, delete posts
- **Post Interactions**: Like posts, add comments
- **Responsive Design**: Works on mobile and desktop

## Tech Stack

- **Framework**: React
- **Language**: TypeScript
- **Styling**: Material-UI (MUI)
- **State Management**: React Context
- **Routing**: React Router
- **HTTP Client**: Axios
- **Build Tool**: Vite

## Environment Variables

Create a `.env` file in the root directory with the following variable:
```plaintext
VITE_API_BASE_URL=http://localhost:5000/api
```

## Installation

```bash
npm install
```
## Running the App
```bash
npm start
```
## Project Structure
```plaintext
src/
├── api/             # API service functions
├── components/      # Reusable components
│   ├── layout/      # Layout components
│   ├── posts/       # Post-related components
│   └── profile/     # Profile-related components
├── context/         # React context providers
├── layouts/           # Custom hooks
├── pages/           # Page components
│   ├── auth/        # Authentication pages
│   ├── feed/        # Feed page
│   ├── posts/       # Post pages
│   └── profile/     # Profile pages
├── types/           # TypeScript types
├── App.tsx          # Main app component
└── main.tsx         # App entry point
```
## Key Components
### Authentication
- `AuthContext`: Manages authentication state
- `LoginPage`: User login form
- `SignupPage`: User registration form

### Profiles
- `ProfilePage`: View user profiles
- `EditProfilePage`: Edit profile form
- `FollowButton`: Follow/unfollow users
- `LikeButton`: Like/unlike profiles

### Posts
- `PostsPage`: List of all posts
- `PostDetailPage`: Single post view
- `PostCard`: Post display component
- `CreatePostForm`: Form to create new posts
- `CommentSection`: Post comments

### Layout
- `AppBar`: Top navigation bar
- `Drawer`: Side navigation drawer
- `MainLayout`: Main app layout
- `AuthLayout`: Auth pages layout

## State Management
The app uses React Context for state management:
- `AuthContext`: Manages user authentication state
- `State` is lifted up for components that need to share data
