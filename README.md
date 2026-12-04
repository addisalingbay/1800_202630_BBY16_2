# SCAMMEDIA

## Overview

ScamMedia is a mobile-friendly web app that helps everyday people recognize scams through other users' real experiences. Users can post their own scam stories, browse posts in their feed, and vote on whether a post is a scam or not.

Developed for the COMP 1800 course, this project applies User-Centred Design practices and agile project management, and demonstrates integration with Firebase backend services for storing user favorites.

---

## Features

- Sign up and log in with email and password
- Browse a feed of scam posts and open any post to read and write comments
- Vote on a post as "scam" or "not scam" (long press the eye icon), and give comments a thumbs up or down
- Create posts with a title, description, tags, and an optional image link
- View your own posts
- Save posts into your own folders
- Filter the feed by keyword, tag, scam rating, or date
- Notifications panel (in-app only, see limitations)
- Settings panel with account info and sign out
---

## Technologies Used

- **Frontend:** HTML, CSS, JavaScript, [Bootstrap 5](https://getbootstrap.com/)
- **Build tool:** [Vite](https://vitejs.dev/)
- **Auth and database:** Firebase Authentication and Cloud Firestore
- **Hosting:** Firebase Hosting
---

## Usage

Use 'npm run dev' to start project

---

## Project Structure

```
.
├── Web_Files/
│   ├── html/            Page markup (login, home, for-you, create post, my posts, comments, ...)
│   ├── css/             Page styles
│   └── js/              Page logic, auth helpers, Firebase setup, saved posts, filters
├── for_you_page/
│   └── bookmarked_page/ Saved posts page
├── src/main.js          Bootstrap import
├── images/              Icons and images
├── firestore.rules      Firestore security rules
├── firebase.json        Hosting and rules config
├── vite.config.js       Lists each HTML page as a build entry
└── package.json
```



## Contributors

- **Adrienne Salingbay** - Aspires to become a software engineer after graduation. My hobbies include swimming and digital drawing.
- **Yuri Walker** - BCIT CST Student with two published games and poor sleep schedule
- **Louie Elizarde** BCIT CST Student apsiring to learn the foundations of software development. Fun Fact: I am interesed in game development.

---

## Acknowledgments

- [Firebase](https://firebase.google.com/), [Vite](https://vitejs.dev/), and [Bootstrap](https://getbootstrap.com/) documentation
- COMP 1800 instructors at BCIT for the project template and guidance

## Limitations and Future Work

### Limitations
- The settings panel is only partly built. "Appearance", "Contact us", and "About us" don't do anything yet.
- Comments are single comments only. You can't reply to other comments, so there's no real discussion thread.
- Notifications only show inside the app. Nothing is sent to users by email or push.
- Posts can't be deleted or edited once created.
- Images are added by pasting a link, not by uploading a file.
- The `posts/Tags` document has to be created by hand.

### Future Work

- Finish the settings panel (appearance, contact us, about us)
- Replies and proper discussions in comment sections
- Email notifications when a new post is created
- Image uploads, and editing or deleting your own posts
## License

