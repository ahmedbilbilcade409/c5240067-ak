# Wildlife Quiz Adventure – Project Documentation

## Project Title
**Wildlife Quiz Adventure** – An educational quiz game where users answer wildlife questions to progress through a wild adventure, with lifelines and levels by region and difficulty.

---

## Problem Statement
Students and learners need an engaging, browser-based way to test their wildlife knowledge. The application must:
- Let users choose an adventure (region and difficulty) and answer multiple-choice questions.
- Provide lifelines (hint and skip) to support learning.
- Run fully in the browser with no backend.
- Meet course requirements: Header, Navigation, Footer, responsive design, DOM manipulation, event handling, data manipulation, and form validation.

---

## Features

### Core Gameplay
- **Levels by Region:** Jungle or Desert.
- **Levels by Difficulty:** Easy, Medium, or Hard.
- **Quiz flow:** 5 random questions per game; user selects one of four answers; feedback and progress to next question.
- **Lifelines:** One **Hint** and one **Skip** per game.

### Website Basics
- **Header:** Site title and tagline.
- **Navigation:** Home, How to Play, High Scores (with active state).
- **Footer:** Copyright and project info; year set via JavaScript.

### User Interface
- Buttons (Start, Hint, Skip, Next, Play Again, nav links).
- Forms (start form with name, region, difficulty).
- Navigation menu with clear links.

### Responsive Design
- Works on **desktop**, **tablet**, and **mobile**.
- **Media queries** for 768px (tablet) and 480px (mobile).
- Flexible layouts (flexbox, max-width, percentage-based where needed).

### DOM Manipulation
- **Creating elements:** Answer buttons and high-score list items created in JavaScript.
- **Updating content:** Question text, progress text, feedback, score text, high scores list.
- **Showing/hiding:** Start, quiz, result, How to Play, and High Scores sections; error messages; hint; next button.
- **Modifying styles:** Progress bar width, input error class, nav active class.

### Event Handling
- **click:** Start, Hint, Skip, Next, Play Again, nav links, back links, answer buttons.
- **submit:** Start form (validated; prevents invalid submit).
- **change:** Region and difficulty selects (used to clear errors).
- **keyup:** Player name input for live validation and error messages.
- All handlers use **addEventListener()**.

### Data Manipulation
- **Arrays and objects:** `allQuestions`, `currentQuestions`, high scores from localStorage.
- **Filtering:** Questions by region and difficulty.
- **Sorting:** High scores by score rate and score; shuffle questions.
- **CRUD:** Add high score (Create), read high scores (Read), display list; data stored in localStorage.

### Form Validation
- **Required:** Player name must not be empty.
- **Format/length:** Name 2–30 characters (trimmed).
- **Error display:** Message under the name field; input gets error class.
- **Prevent invalid submit:** Form submit handler validates and does not start quiz if invalid.

### Bonus
- **localStorage:** High scores saved and loaded; list sorted and limited to top 20.

---

## Technologies Used
- **HTML5:** Structure, semantic tags (header, nav, main, footer, section, form, labels, inputs, buttons).
- **CSS3:** Layout (flexbox), colors, gradients, borders, media queries, transitions.
- **JavaScript (ES5-style):** Variables, functions, loops, conditionals, arrays, objects, DOM APIs (`getElementById`, `querySelectorAll`, `createElement`, `classList`, `innerHTML`, `style`), `addEventListener`, `localStorage`, `JSON.parse`/`JSON.stringify`.

---

## How to Use the System

1. **Open the project:**  
   Open `index.html` in a modern browser (Chrome, Firefox, Edge, Safari).

2. **Home – Start a quiz:**
   - Enter your name (required, 2–30 characters). Errors show as you type (keyup) and on submit if invalid.
   - Choose **Region** (Jungle or Desert) and **Difficulty** (Easy, Medium, Hard).
   - Click **Start Adventure**. If the name is invalid, an error message appears and the quiz does not start.

3. **During the quiz:**
   - Read the question and click one of the four answer buttons.
   - Optionally use **Hint** (once per game) or **Skip** (once per game).
   - After answering, click **Next** to go to the next question. Progress is shown in text and with the progress bar.

4. **After the quiz:**
   - View your score and a short message. Your score is saved to high scores automatically.
   - Click **Play Again** to return to the start screen and play again.

5. **Navigation:**
   - **How to Play:** Explains rules and steps.
   - **High Scores:** Shows saved high scores (name, score/total, region, difficulty). Data comes from localStorage.

6. **Responsive use:**  
   Resize the window or use a phone/tablet; layout and buttons adapt for smaller screens.

---

## Project Files
- **index.html** – Structure, header, navigation, footer, start form, quiz screen, result screen, How to Play, High Scores.
- **style.css** – All styling, responsive rules, form and quiz layout.
- **script.js** – Quiz logic, validation, events, DOM updates, high scores (localStorage).

---

*Wildlife Quiz Adventure – Educational front-end project. Runs fully in the browser.*
