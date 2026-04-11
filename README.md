#MIND-PAD

A lightweight notes web app built with HTML, CSS and vanilla JavaScript.

## Overview
This project allows users to create, edit, and delete notes in a simple interface.  
Notes are stored locally in the browser so they persist across page reloads.

Features
- Create new notes
- Edit existing notes
- Delete notes
- Persistent storage using localStorage
- Responsive layout (works on mobile and desktop)
- Card-based UI with basic interactions
- Live note count and empty state handling

Tech Stack
- HTML
- CSS
- JavaScript 

How it works
Notes are stored in an array and synced to localStorage using JSON.  
Whenever a change is made (add, edit, delete), the UI is re-rendered to reflect the current state.

Goal
The goal was to keep the implementation simple while focusing on:
- DOM manipulation
- Event handling
- Basic state management
- Building UI without frameworks

