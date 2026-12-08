# Art Explorer

## Project Description
Art Explorer is a web application that allows users to explore artworks from The Metropolitan Museum of Art Collection API. Users can browse artwork collections and save their favorite artworks.

## Technologies Used
- Laravel 13
- React
- Inertia.js
- TypeScript
- Tailwind CSS
- PostgreSQL
- The Metropolitan Museum of Art Collection API

## Main Features
- Browse artworks from The Met Museum API
- Paginated artwork browsing
- API response caching
- API error handling and fallback messages
- User registration and login
- User logout
- Favorites management (Create, Read, Update, Delete)
- Users can manage only their own favorites

## Installation and Setup

1. Clone the repository:
   `git clone https://github.com/john-loel/Art-Explorer.git`

2. Open the project folder:
   `cd Art-Explorer`

3. Install PHP dependencies:
   `composer install`

4. Install JavaScript dependencies:
   `npm install`

5. Create the environment file:
   `copy .env.example .env`

6. Generate the application key:
   `php artisan key:generate`

7. Configure your PostgreSQL database in `.env`.

8. Run migrations:
   `php artisan migrate`

9. Start the development servers:

   Terminal 1:
   `php artisan serve`

   Terminal 2:
   `npm run dev`

## API Source
The Metropolitan Museum of Art Collection API:
https://metmuseum.github.io/

## Developer
Individual Project