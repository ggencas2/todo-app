# To-Do App

A simple to-do list app built with vanilla JavaScript, HTML and CSS.
No frameworks — just the fundamentals.

## Features
- Add tasks
- Mark tasks as complete
- Delete tasks
- Input validation — no empty tasks allowed

## What I used
- HTML5 — semantic structure
- CSS3 — Flexbox layout, custom styling
- JavaScript — DOM manipulation, event listeners

## What I learned building this
- Preventing event bubbling with `e.stopPropagation()` — without it
  clicking delete also toggled the done state on the parent li
- Discovered `text-decoration` bleeds into child elements and cannot
  be overridden — fixed by wrapping task text in a span and targeting
  that instead
- `textContent` is safer than `innerHTML` for user input — innerHTML
  can expose the page to XSS attacks
- A form's submit event catches keyboard Enter submissions but a
  button click listener does not — always listen on the form
- Using `.trim()` on input values to catch spaces-only submissions
  that would otherwise pass an empty string check

## How to run it
1. Clone the repo: `git clone https://github.com/ggencas2/todo-app`
2. Open `index.html` in your browser
— no install needed

## Screenshot
![To-Do App screenshot](screenshot.png)