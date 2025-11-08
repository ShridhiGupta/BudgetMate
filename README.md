# BudgetMate

A modern financial empowerment platform designed to help users take control of their finances with smart budgeting tools.

## Features

- **Simple Registration** - Get started by entering just your name
- **Budget Calculator** - Calculate your monthly savings potential
- **Real-time Calculations** - Instantly see your savings amount and percentage
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Modern UI** - Clean, intuitive interface with smooth animations

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript
- **Backend**: Node.js, Express.js
- **Currency**: Indian Rupee (₹)

## Project Structure

```
BudgetMate/
├── index.html      # Main application page
├── app.js          # Frontend JavaScript logic
├── styles.css      # Application styling
├── server.js       # Express backend server
└── README.md       # Project documentation
```

## Getting Started

### Prerequisites
- Node.js installed on your system
- npm (Node Package Manager)

### Installation

1. Navigate to the project directory:
```bash
cd "d:\Projects\Citizen Services"
```

2. Install dependencies:
```bash
npm install express
```

### Running the Application

1. Start the server:
```bash
node server.js
```

2. Open your browser and visit:
```
http://localhost:3000
```

3. The application will be running on port 3000

## How to Use

1. **Enter Your Name** - Start by entering your name in the Welcome section and click Continue
2. **Budget Calculation** - In the Budget Calculator section:
   - Enter your monthly income
   - Enter your monthly expenses
   - Click "Calculate Savings" to see your results
3. **View Results** - See your savings amount and the percentage of income saved

## Features Explained

### Registration
- Simple name-only registration to get started quickly
- Data is stored on the backend for future reference

### Budget Calculator
- Calculates the difference between income and expenses
- Displays savings amount in Indian Rupees (₹)
- Shows savings as a percentage of income
- Provides warnings for overspending scenarios

## Error Handling

If you see "Connection error. Make sure the server is running":
- Ensure the server is started with `node server.js`
- Check that the server is running on http://localhost:3000
- Verify port 3000 is not blocked by other applications

## File Descriptions

- **index.html** - Contains the HTML structure with registration form and budget calculator
- **app.js** - Handles form submissions, budget calculations, and API communication
- **styles.css** - Modern styling with gradients, animations, and responsive design
- **server.js** - Express server that handles registration endpoint and serves static files

## Future Enhancements

- User authentication and login
- Data persistence to database
- Multiple budget categories
- Spending analytics and charts
- Monthly history tracking
- Budget goals and targets

## License

This project is open source and available for personal and commercial use.

## Contact & Support

For issues or questions about BudgetMate, please check your server logs or contact the development team.
