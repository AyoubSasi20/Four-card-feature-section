# Frontend Mentor - Four card feature section solution

This is a solution to the [Four card feature section challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/four-card-feature-section-weK1eFYK). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)


## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size.
- Experience a fluid and responsive design that adapts seamlessly from mobile to desktop.

### Screenshot

![](./public/Desktop-view.png) 
![](./public/Mobile-view.png) 

### Links

- Solution URL: [###]
- Live Site URL: [###]

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- **CSS Grid** (for the complex desktop layout)
- Mobile-first workflow
- Fluid Typography & Spacing techniques
- [React](https://reactjs.org/) - JS library
- [Vite](https://vitejs.dev/) - Frontend Tooling

### What I learned

This challenge was a massive level-up for my responsive design skills. Instead of just relying on fixed breakpoints, I deeply integrated **Fluid Design** principles.

One of the highlights was using the CSS `clamp()` function to make padding and font sizes perfectly scale across all devices without breaking the layout:
```css
.container {
  /* Fluid padding that breathes with the screen size */
  padding: clamp(20px, 5vw, 40px);
}

.header h1 {
  /* Ensuring the main title stays on one line and scales dynamically */
  white-space: nowrap;
  font-size: clamp(18px, 6vw, 36px);
}
```
I also mastered creating the "diamond" shape layout on the desktop view using a highly optimized CSS Grid implementation:
```css
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

/* Positioning cards specifically within the grid */
.cyan {
  grid-column: 1;
  grid-row: 2/4;
}
```
## Author
- Frontend Mentor - @AyoubSasi20 (https://www.frontendmentor.io/profile/AyoubSasi20)
