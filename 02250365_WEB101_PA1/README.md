# Google Homepage Recreation - React Web Application

## Student Information

Student Number: 02250365
Name: Ritesh Adhikari
Module: WEB101 - Web Development
Assignment: PA1 - React Web Page Recreation
Submission Date: 3rd April, 2026

## Project Overview

This project recreates the Google homepage using React.js component-based architecture. The application demonstrates modern front-end development techniques including responsive design, interactive functionality, dark mode support, and a frontend sign-in dropdown menu. The project focuses on creating a functional, responsive interface that mimics the core Google search experience.

## GitHub Repository

https://github.com/RiteshAdhikari005/WEB_101.git

## Features Implemented

Core Functionality:

- Google Search - Fully functional search that opens results in a new tab
- I'm Feeling Lucky - Simulated random redirect feature with alert message
- AI Mode - New feature button positioned below the search bar
- Dark Mode Toggle - Theme switching accessible through hamburger menu
- Light Mode Toggle - Switch back to light theme from dark mode
- Responsive Design - Works perfectly on desktop, tablet, and mobile devices
- Sign In Dropdown - Frontend demo with multiple sign-in options
- Voice Search Icon - UI demonstration with alert functionality

Sign In Dropdown Features:

- User profile section showing guest user information
- Google Account sign-in option
- Email sign-in option
- Phone sign-in option
- Create account option for new users
- Help link for support
- Privacy link for policy information
- Terms link for terms of service

UI and UX Features:

- Smooth transitions for all theme changes
- Hover effects on all clickable elements
- Authentic Google color scheme for both light and dark modes
- Responsive typography that scales with device width
- Accessible design with clear contrast ratios
- Click outside to close dropdown menus

## Technology Stack

React version 18.3.1 - UI library for component-based development
Vite version 5.0.0 - Build tool and development server
JavaScript ES6+ - Modern JavaScript features
CSS3 - Styling with responsive design
Local Storage - Persistent theme preference storage

## Component Hierarchy

App (Root Component)

- Header Section
  - Gmail Link
  - Images Link
  - Hamburger Menu Button
    - Dark Mode Toggle Option
    - Light Mode Toggle Option
  - Sign In Button
    - Sign In Dropdown Menu
      - User Profile Section
        - User Avatar
        - Guest User Name
        - Guest Email Address
      - Google Account Option
      - Email Option
      - Phone Option
      - Create Account Option
      - Help Link
      - Privacy Link
      - Terms Link

- Main Content Section
  - Google Logo
  - Search Form
    - Search Input Field
    - Search Icon
    - Voice Search Icon
    - AI Mode Button
  - Action Buttons
    - Google Search Button
    - I'm Feeling Lucky Button

- Footer Section
  - Location Display (Bhutan)
  - Left Navigation Links
    - About Link
    - Advertising Link
    - Business Link
    - How Search works Link
  - Right Navigation Links
    - Privacy Link
    - Terms Link
    - Settings Link

## Responsive Breakpoints

Mobile Devices:

Screen width less than 480 pixels
Compact layout with smaller text
Stacked elements for better mobile experience

Tablet Devices:

Screen width between 480 pixels and 768 pixels
Medium sizing with adjusted spacing
Balanced layout for tablet viewing

Desktop Devices:

Screen width greater than 768 pixels
Full layout with maximum width constraints
Standard Google homepage experience

Responsive Design Details:

Logo size scales from 36 pixels to 80 pixels using clamp function
Search bar uses 90 percent width on mobile with maximum 584 pixels on desktop
Buttons have smaller padding on mobile devices
Footer links wrap and center on smaller screens
All spacing uses clamp function for fluid values

## Installation and Setup

Prerequisites:

Node.js version 14 or higher
npm version 6 or higher or yarn package manager
Git for version control

Step by Step Installation:

Step 1 - Clone the repository

git clone https://github.com/RiteshAdhikari005/02250365_WEB101_PA1.git

Step 2 - Navigate to project directory

cd 02250365_WEB101_PA1

Step 3 - Install dependencies

npm install

Step 4 - Start development server

npm run dev

Step 5 - Open in browser

http://localhost:5173

Build for Production:

npm run build

## Project Structure

02250365_WEB101_PA1/
├── src/
│ ├── App.jsx - Main application component
│ ├── App.css - Global styles for responsive design
│ ├── main.jsx - Application entry point
│ └── index.css - Global reset styles
├── public/ - Static assets
├── index.html - HTML template
├── package.json - Dependencies and scripts
├── vite.config.js - Vite configuration
├── README.md - Project documentation
└── .gitignore - Git ignore rules

## Design Decisions

Inline Styles vs CSS Modules:

Used inline styles with JavaScript objects for dynamic theme switching
Enables seamless dark and light mode transitions with state management
Allows real-time theme changes without CSS reloading

Single Component Architecture:

All logic contained in App.jsx instead of separate component files
Simplifies state management for theme and dropdown menus
Easier to maintain and debug for this assignment scope

Dark Mode Implementation:

Used React useState hook with localStorage persistence
Provides persistent user preference across browser sessions
Theme object contains dynamic color values for all elements

Responsive Design Approach:

Used CSS clamp function and media queries for fluid typography
Smooth scaling across all device sizes without multiple breakpoints
Ensures consistent user experience on any screen size

AI Mode Placement:

Positioned below search bar inside search form container
Matches reference image and maintains visual hierarchy
Clear distinction from main search buttons

## Functionality Definitions

Search Functionality:

Opens Google search results in a new tab by redirecting to https://www.google.com/search with the user's query as a parameter. The search is triggered by pressing Enter key or clicking the Google Search button.

Dark and Light Mode:

Toggles between light and dark themes by changing CSS color values throughout the application. The preference is saved to localStorage and persists across browser sessions. Accessible through the hamburger menu in the header.

AI Mode:

Demonstrates additional feature with an alert dialog indicating AI-powered search capabilities. Can be extended to integrate with actual AI APIs in the future. Positioned below the search bar.

Voice Search:

UI demonstration of Google's voice search feature with an alert dialog. Future implementation could use the Web Speech API for actual voice recognition.

Sign In Dropdown:

Frontend demonstration of a sign-in interface showing various authentication options. Includes Google Account, Email, and Phone sign-in methods. Also provides create account option and help links. All options trigger alert dialogs as this is a frontend-only demo.

## Third Party Dependencies

No additional third party libraries are used in this project. All icons are custom SVG elements created inline. Only core React dependencies including react, react-dom, and vite are included.

## Browser Compatibility

The application has been tested and verified on the following browsers:

Google Chrome version 120 and above
Mozilla Firefox version 120 and above
Microsoft Edge version 120 and above
Safari version 17 and above
Opera version 100 and above

Mobile testing includes Chrome DevTools device emulations, Safari iOS Simulator, and responsive design verification on actual devices.

## Performance Optimizations

Implemented Optimizations:

Minimal re-renders using useState hooks
CSS transitions instead of JavaScript animations
No external font loading using system fonts only
SVG icons instead of image files
Efficient event handlers with proper cleanup

Expected Lighthouse Scores:

Performance score of 95 or higher
Accessibility score of 90 or higher
Best Practices score of 95 or higher
SEO score of 100

## Future Improvements

Short term enhancements:

Add search suggestions dropdown
Implement actual voice recognition using Web Speech API
Add keyboard shortcuts such as Ctrl+K for search focus
Implement infinite scroll for search results
Add user authentication for sign in

Long term features:

Connect to Google Custom Search JSON API
Add image search functionality
Save search history for returning users
Add weather widget to homepage
Implement progressive web app capabilities

## Known Issues and Limitations

Voice Search is currently simulated with an alert and requires Web Speech API integration for full functionality

AI Mode is a demo only and needs backend AI integration for actual functionality

I'm Feeling Lucky is simulated and requires Google's actual random redirect logic

Sign In button is frontend UI only with no actual authentication

Apps Menu is not implemented and would require Google services integration

## Troubleshooting

White screen on load:

Clear your browser cache and restart the development server using npm run dev --force

Dark mode not persisting:

Check localStorage in browser developer tools and clear site data, then reload the page

Styles not updating:

Perform a hard refresh using Ctrl+Shift+R on Windows or Cmd+Shift+R on Mac, or restart the development server

Git push rejected:

Use force push with git push -f origin main only if you are sure about overwriting remote content

## Development Process

Week 1 - Planning and Setup:

Analyzed Google homepage structure
Set up React with Vite build tool
Created component hierarchy plan

Week 2 - Implementation:

Built static version with basic styles
Implemented search functionality
Added responsive design for all devices

Week 3 - Enhancements:

Integrated dark and light mode switching
Added hamburger menu for theme toggle
Implemented AI Mode button below search bar
Created sign in dropdown menu

Week 4 - Testing and Documentation:

Performed cross browser testing
Verified responsive design on multiple devices
Completed documentation and README file

## References

React Documentation - https://react.dev
Vite Documentation - https://vitejs.dev
Google Design Guidelines - https://design.google
MDN Web Docs - https://developer.mozilla.org
CSS Tricks Clamp Function - https://css-tricks.com/linearly-scale-font-size-with-css-clamp

## Version History

Version 1.0.0 dated 3rd April 2026

Initial release with core functionality including search, responsive design, and footer links

Version 1.1.0 dated 3rd April 2026

Added dark mode support with localStorage persistence and theme switching

Version 1.2.0 dated 3rd April 2026

Added AI Mode button positioned below search bar and responsive design improvements

Version 1.3.0 dated 3rd April 2026

Added sign in dropdown menu with multiple authentication options and help links

## Academic Integrity Declaration

I hereby declare that this submission is my own original work and all sources have been properly acknowledged. The code implementation, design decisions, and documentation are my own. Any references or inspirations are cited appropriately.

Signature: Ritesh Adhikari
Date: 3rd April, 2026

## Contact Information

Student Name: Ritesh Adhikari
Student Number: 02250365
Module: WEB101
Institution: College of Science and Technology

Thank you for reviewing this project.

References
Google Homepage Design - https://www.google.com

React Documentation - https://react.dev

Vite Documentation - https://vitejs.dev
