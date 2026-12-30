# Team Availability Tracker

A responsive web application that allows users to monitor and manage team members' availability using a simple dashboard.

## Features

- Displays 6 sample team members.
- Shows the total number of available members.
- Green cards indicate available members.
- Grey cards indicate unavailable members.
- Availability can be changed using toggle switches.
- Saves availability changes in an SQLite database.
- Uses GET and PATCH API endpoints.
- Updates the interface only after server confirmation.
- Reverts failed updates and displays an error message.
- Responsive design for desktop and mobile devices.

## Technologies Used

- Python
- Flask
- SQLite
- HTML
- CSS
- JavaScript
- GitHub

## Project Structure

```text
team-availability-tracker/
│
├── app.py
├── requirements.txt
├── README.md
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js
```


## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/Afvana/team-availability-tracker.git
```

2. Open the project folder:

```bash
cd team-availability-tracker
```

3. Install the required package:

```bash
pip install -r requirements.txt
```

4. Run the application:

```bash
python app.py
```

5. Open your browser and visit:

```text
http://127.0.0.1:5000
```

The SQLite database and sample team members are created automatically when the application starts.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /members | Fetch all team members |
| PATCH | /members/<id> | Update member availability |

## Screenshots

### Desktop View

Add your desktop screenshot here.

### Mobile View

Add your mobile screenshot here.

## Database

SQLite is used to store team member information, including:

- ID
- Name
- Role
- Availability status

Availability information remains saved after refreshing the website.

## Author

Created as part of an internship project.

## Project Title

Task 5 – Team Availability Tracker
