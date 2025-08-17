# Cash Record - Expense Tracker

A responsive web application for tracking personal expenses and income. This application uses local storage to save your transaction data directly in your browser.

## Features

- Track both income and expenses
- Categorize transactions
- Filter transactions by category, type, and date range
- Visual summary with charts
- Responsive design for mobile and desktop use
- Data persistence using localStorage
- No server required - works entirely in your browser

## Usage

### Adding Transactions

1. Fill in the transaction details in the "Add New Transaction" form:
   - Description: What the transaction was for
   - Amount: The monetary value
   - Type: Whether it's an income or expense
   - Category: Select the appropriate category
   - Date: When the transaction occurred
2. Click "Add Transaction" to save it

### Viewing and Filtering Transactions

- All transactions appear in the "Transaction History" section
- Use the filter controls to narrow down transactions by:
  - Category (Food, Transportation, Utilities, etc.)
  - Type (Income or Expense)
  - Date Range (Today, This Week, This Month, or All Time)

### Deleting Transactions

- Click the trash icon next to any transaction to delete it

### Expense Summary

- View a visual breakdown of your expenses by category in the doughnut chart

## Technical Details

- Built with vanilla JavaScript, HTML, and CSS
- Uses Chart.js for data visualization
- Responsive design with media queries
- Data stored in browser's localStorage

## Privacy

All your data is stored locally on your device in the browser's localStorage. No data is sent to any server, ensuring your financial information remains private.

## Installation

No installation required! Simply open the index.html file in your web browser to start using the application.

## License

MIT