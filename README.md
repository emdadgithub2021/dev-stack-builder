# Dev Stack — Developer Stack Builder

A modern, responsive React application that helps developers explore web technologies and build their personal technology stack.

Dev Stack provides a curated collection of 15 development tools. Users can explore technologies, search by name, filter by category, and build a personalized stack by adding and removing technologies.

## Live Demo

**Live Website:** https://dev-stack-builder-creq.netlify.app

Explore the live application and build your own personalized developer technology stack.

## GitHub Repository

**Source Code:** https://github.com/emdadgithub2021/dev-stack-builder

## Technologies Used

- React 18
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- Custom CSS
- Lucide React
- React-Toastify
- JSON

## Key Features

1. **Responsive Navigation and Hero Section:** Sticky navigation bar, mobile hamburger menu, responsive hero layout, and a consistent orange-to-pink-to-violet gradient design.

2. **Technology Explorer:** Loads 15 curated technologies from a separate JSON file and displays them in responsive cards. Users can search technologies and filter them by category.

3. **Interactive Stack Builder:** Users can add and remove technologies, prevent duplicate selections, view the selected technology count, and clear their entire stack using the Remove All feature.

4. **Toast Notifications:** React-Toastify provides feedback for adding technologies, duplicate selection attempts, individual removal, and removing all selected technologies.

5. **Loading and Fallback States:** Displays a loading indicator while fetching technology data and uses bundled JSON data as a fallback if the fetch request fails.

6. **Responsive Design:** Adapts the navigation, hero section, technology cards, stack panel, and footer to desktop, tablet, and mobile screen sizes.

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/emdadgithub2021/dev-stack-builder.git
cd dev-stack-builder
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

Open the local development URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

### 4. Create a Production Build

```bash
npm run build
```

The production-ready files will be generated inside the `dist` directory.

### 5. Preview the Production Build

```bash
npm run preview
```

## Deployment

This project is deployed using Netlify and connected to the GitHub repository.

### Netlify Deployment Settings

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Production branch:** `main`

The website is automatically redeployed when new changes are pushed to the GitHub `main` branch.

## Project Structure

```text
dev-stack-builder/
├── public/
│   └── data/
│       └── technologies.json
├── src/
│   ├── components/
│   │   ├── Brand.jsx
│   │   ├── Hero.jsx
│   │   ├── InfoSections.jsx
│   │   ├── Navbar.jsx
│   │   ├── StackPanel.jsx
│   │   ├── TechnologyCard.jsx
│   │   └── TechnologySection.jsx
│   ├── data/
│   │   └── technologies.json
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## React Questions and Answers

### 1. What is JSX, and why is it used in React?

JSX stands for JavaScript XML. It is a syntax extension that allows developers to write HTML-like markup inside JavaScript.

JSX makes React components easier to read, write, and maintain. It also allows developers to describe how the user interface should look using familiar HTML-like syntax.

### 2. What is the difference between props and state?

**Props** are data passed from a parent component to a child component. They are read-only from the receiving component's perspective.

**State** is data managed within a component. It can change over time, and when state changes, React re-renders the relevant component.

### 3. What does the useState hook do, and where did you use it in this project?

The `useState` hook allows functional components to store and update state.

In this project, I used `useState` to manage:

- Selected technologies in the personal stack.
- Technology search text.
- Selected category filter.
- Loading status.
- Mobile navigation menu state.

For example:

```jsx
const [stack, setStack] = useState([]);
```

This state stores the technologies selected by the user.

### 4. What does the useEffect hook do, and why did you need it to load the JSON data?

The `useEffect` hook allows React components to perform side effects, such as fetching data, subscribing to events, or updating external resources.

In this project, I used `useEffect` to fetch the technology data from the local JSON file when the component first loads.

It also manages the loading state and handles the data-fetching process.

### 5. Why does every item in a .map() list need a unique key prop?

React uses keys to identify individual elements in a list.

A unique key helps React understand which items have been added, removed, or changed. This makes list updates more efficient and helps prevent rendering problems.

For example:

```jsx
technologies.map((technology) => (
  <TechnologyCard
    key={technology.id}
    technology={technology}
  />
))
```

Here, `technology.id` provides a unique key for each technology card.

### 6. What is conditional rendering? Show one place you used it.

Conditional rendering means displaying different elements based on a condition.

In this project, conditional rendering is used in the Stack Panel.

When the selected stack is empty, the application displays an empty-state message. When technologies are selected, it displays the selected technology items.

### 7. How do you pass data from a parent component to a child component, and how does a child send something back to the parent?

A parent component passes data to a child component through props.

To send information from a child back to its parent, the parent passes a callback function as a prop. The child calls that function when an action occurs.

For example, a parent can pass an `onRemove` callback to a child component. When the user clicks the remove button, the child calls the callback, allowing the parent to update its state.

## Git Commit History

This project includes 10 meaningful Git commits documenting the initial development process, followed by additional commits for documentation and deployment updates.

1. `chore: initialize Vite React project`
2. `style: configure global design system and app entry`
3. `feat: build responsive navbar and hero section`
4. `data: add curated technology JSON dataset`
5. `feat: create reusable technology cards`
6. `feat: implement technology search and category filters`
7. `feat: add stack selection and removal state`
8. `feat: add project, about, and responsive footer sections`
9. `docs: add project README and React answers`
10. `chore: add git ignore rules and finalize setup docs`

## Additional Notes

- The project uses a separate JSON file to store technology information.
- Technology icons are loaded from public CDN URLs, so an internet connection is required to display them.
- Social profile links should be updated with the appropriate personal profiles before final submission.

---

**Built with React and curiosity. Explore technologies, build your stack, and create something meaningful!**