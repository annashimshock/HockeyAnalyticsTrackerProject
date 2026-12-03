# NHL Analytics

A full-stack NHL statistics dashboard built with Next.js, React, Node.js, and Express. NHL Analytics retrieves current league standings and team schedules from the NHL's public web API, then organizes that information into an interactive standings page and team-specific dashboards.

**Live Application:** https://nhlstattracker.vercel.app/  
**Source Code:** [GitHub Repository](https://github.com/annashimshock/HockeyAnalyticsTrackerProject)

---

## Overview

Puck Analytics provides a central place to explore NHL standings and team schedules. Users can browse teams by conference and division, select a team, and view its season record, standings points, completed games, and upcoming schedule.

The application uses a separately deployed frontend and backend. The frontend communicates with Next.js API routes, which forward requests to an Express server. The Express server retrieves data from the NHL API and returns it to the application.

## Features

### League Standings and Team Navigation

- Retrieves current NHL standings from the NHL API.
- Organizes the league into the Eastern and Western Conferences and their respective divisions.
- Sorts teams by division position.
- Displays team logos, games played, wins, losses, overtime losses, and points.
- Allows users to select a team directly from the standings page.

### Team-Specific Dashboards

- Uses dynamic Next.js routing (`/dashboard/[team]`) to serve a dashboard for each of the 32 NHL teams.
- Retrieves the selected team's season schedule using its NHL abbreviation.
- Applies team-specific primary and secondary colors throughout the dashboard.
- Includes a team selector and navigation back to the league standings.

### Statistical Calculations

Rather than relying exclusively on precomputed summary values, the dashboard processes the team's schedule data to calculate:

- Wins, losses, and overtime/shootout losses.
- Standings points, using two points for a win and one point for an overtime or shootout loss.
- Games played, based on completed regular-season games.

The dashboard filters for completed regular-season games and uses the home and away scores to determine each result.

### Game Schedule

- Displays up to 10 recent completed games, including opponents, dates, scores, and W/L/OTL outcomes.
- Displays up to 10 upcoming regular-season games, including opponents, dates, and home/away status.
- Provides separate tabs for recent results and upcoming games.

### User Experience

- Custom landing page and standings interface.
- Team-logo transition animation when opening or switching dashboards.
- Team-themed dashboard colors and controls.
- Loading and error states, including a retry action when team data cannot be retrieved.
- Responsive standings layout with a single-column division layout on smaller screens.

## Technology Stack

| Layer | Technologies |

| Frontend | Next.js 16, React 19, JavaScript |

| Backend | Node.js, Express 5 |

| API Integration | NHL Public Web API, Fetch API |

| Styling | CSS, CSS Modules, inline React styles |

| Deployment | Vercel (frontend), Render (backend) |

| Development and Version Control | npm, Git, GitHub |

| Container Configuration | Docker, Docker Compose |

## Application Architecture

The application separates presentation, application routing, and external data retrieval.

1. **Next.js Frontend:** Renders the landing page, standings, and dynamic team dashboards.
2. **Next.js API Routes:** Provide frontend-facing endpoints and forward requests to the Express backend.
3. **Express Backend:** Validates team abbreviations, requests data from the NHL API, and returns JSON responses.
4. **NHL API:** Supplies current league standings and team season schedules.

### Main Application Routes

| Route | Description |

| `/` | Landing page |

| `/teams` | League standings and team selection |

| `/dashboard/[team]` | Team-specific dashboard, such as `/dashboard/SEA` |

### Backend Endpoints

| Endpoint | Description |

| `GET /api/standings` | Retrieves current NHL standings |

| `GET /api/teams/:teamAbbrev` | Retrieves the season schedule for a valid NHL team abbreviation |

### Frontend API Routes

| Endpoint | Description |

| `GET /api/standings` | Forwards the standings request to the Express backend |

| `GET /api/teams/[team]` | Forwards a selected team's schedule request to the Express backend |

The frontend API routes use `BACKEND_URL` to locate the Express server. This allows the same frontend code to communicate with a local backend during development and a deployed backend in production.

## Running Locally

### Prerequisites

- Node.js 20.9 or newer
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/annashimshock/HockeyAnalyticsTrackerProject.git
cd HockeyAnalyticsTrackerProject