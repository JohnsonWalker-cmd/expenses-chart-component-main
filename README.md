# Frontend Mentor - Expenses Chart Component Solution

This is a solution to the [Expenses chart component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/expenses-chart-component-e7yJBUdjwt).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the bar chart and hover over the individual bars to see the correct amounts for each day
- See the current day's bar highlighted in a different colour to the other bars
- View the optimal layout for the content depending on their device's screen size
- See hover states for all interactive elements on the page
- **Bonus**: Use the JSON data file provided to dynamically size the bars on the chart

### Screenshot

![](./images/Expenses-chart.png)

### Links

- Solution URL: [Add your solution URL here](https://your-github-repo-link)
- Live Site URL: [Add your live site URL here](https://your-live-site-link)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Chart.js library
- Vanilla JavaScript
- Mobile-first workflow

### What I learned

- Working with Chart.js to create interactive data visualizations
- Handling JSON data dynamically
- Implementing custom tooltips and hover states
- CSS Grid and Flexbox layouts
- Responsive design principles

Code examples:

```js
// Dynamic chart creation with Chart.js
function getChart(data){
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map(item => item.day),
      datasets: [{
        data: data.map(item => item.amount),
        backgroundColor: 'hsl(10, 79%, 65%)'
      }]
    }
  });
}
```

```css
.main__wrapper {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 400px;
}
```

### Continued development

Areas I want to focus on in future projects:
- Advanced Chart.js configurations
- CSS animations and transitions
- Accessibility improvements
- Performance optimization

## Author

- Frontend Mentor - [@JohnsonWalker-cmd](https://www.frontendmentor.io/profile/JohnsonWalker-cmd)
- GitHub - [@JohnsonWalker-cmd](https://github.com/JohnsonWalker-cmd)