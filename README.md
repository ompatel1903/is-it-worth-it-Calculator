# Is It Worth It? Calculator

A sarcastic web app that converts purchase prices into hours of work, helping you decide if that impulse buy is really worth your time.

## Features

- **Hours Calculator** - Convert any price to hours of work based on your wage
- **Flexible Income Input** - Enter hourly wage OR yearly salary (assumes 2080 work hours/year)
- **Sarcastic Remarks** - 50+ brutally honest comments based on how much work it costs
- **Purchase History** - Tracks your last 10 calculations (stored locally)
- **Clean UI** - Simple, responsive design

## Example Remarks

- *"One meeting. That's all this costs. ONE MEETING."*
- *"Your bathroom breaks today cost more than this."*
- *"A WEEK?! Do you even like yourself?"*
- *"Your savings account just sent a breakup text."*
- *"At this point, just set your money on fire. Same vibe."*

## Getting Started

### Prerequisites

- Node.js 18+

### Installation

```bash
# Clone the repository
git clone https://github.com/ompatel1903/is-it-worth-it-Calculator.git
cd is-it-worth-it-Calculator

# Install dependencies
npm install

# Start the server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API

### POST `/calculate`

Calculate hours of work for a purchase.

**Request:**
```json
{
  "price": 150,
  "hourlyWage": 25
}
```

Or with yearly salary:
```json
{
  "price": 150,
  "yearlySalary": 52000
}
```

**Response:**
```json
{
  "hours": 6,
  "remark": "A full day's work. Better be life-changing.",
  "message": "This purchase costs you 6 hours of work."
}
```

## Project Structure

```
isitworthit/
├── index.js        # Express server + frontend
├── calculator.js   # Business logic + sarcastic remarks
├── package.json
└── README.md
```

## Tech Stack

- Node.js
- Express
- Vanilla JavaScript (frontend)
- localStorage (history persistence)

## License

MIT
