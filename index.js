import express from 'express';
import { calculateHours, yearlyToHourly, getSarcasticRemark } from './calculator.js';

const app = express();
const PORT = 3000;

app.use(express.json());

// Serve the frontend
app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Is It Worth It?</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, -apple-system, sans-serif;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .container {
      background: white;
      border-radius: 20px;
      padding: 40px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
      max-width: 400px;
      width: 100%;
    }
    h1 { text-align: center; color: #1f2937; margin-bottom: 8px; }
    .subtitle { text-align: center; color: #6b7280; margin-bottom: 32px; }
    label { display: block; font-weight: 600; color: #374151; margin-bottom: 6px; }
    input {
      width: 100%;
      padding: 14px;
      font-size: 16px;
      border: 2px solid #e5e7eb;
      border-radius: 10px;
      margin-bottom: 20px;
      outline: none;
    }
    input:focus { border-color: #667eea; }
    button {
      width: 100%;
      padding: 16px;
      font-size: 16px;
      font-weight: 600;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 10px;
      cursor: pointer;
    }
    button:hover { opacity: 0.9; }
    .result {
      margin-top: 24px;
      padding: 20px;
      background: #f0fdf4;
      border-radius: 10px;
      text-align: center;
      display: none;
    }
    .result.show { display: block; }
    .hours { font-size: 3rem; font-weight: 700; color: #16a34a; }
    .hours-label { color: #6b7280; margin-top: 4px; }
    .remark { margin-top: 16px; font-size: 15px; color: #7c3aed; font-style: italic; padding: 0 10px; }
    .error { background: #fef2f2; color: #dc2626; }
    .toggle-group {
      display: flex;
      background: #f3f4f6;
      border-radius: 10px;
      padding: 4px;
      margin-bottom: 20px;
    }
    .toggle-btn {
      flex: 1;
      padding: 10px;
      border: none;
      background: transparent;
      font-size: 14px;
      font-weight: 600;
      color: #6b7280;
      cursor: pointer;
      border-radius: 8px;
      transition: all 0.2s;
    }
    .toggle-btn.active {
      background: white;
      color: #667eea;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .history {
      margin-top: 24px;
      border-top: 2px solid #e5e7eb;
      padding-top: 20px;
    }
    .history-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }
    .history-title {
      font-weight: 600;
      color: #374151;
      font-size: 14px;
    }
    .clear-btn {
      background: none;
      border: none;
      color: #ef4444;
      font-size: 12px;
      cursor: pointer;
      padding: 4px 8px;
    }
    .clear-btn:hover { text-decoration: underline; }
    .history-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: 200px;
      overflow-y: auto;
    }
    .history-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 12px;
      background: #f9fafb;
      border-radius: 8px;
      font-size: 13px;
    }
    .history-price { font-weight: 600; color: #1f2937; }
    .history-hours { color: #667eea; font-weight: 600; }
    .history-empty {
      text-align: center;
      color: #9ca3af;
      font-size: 13px;
      padding: 20px;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Is It Worth It?</h1>
    <p class="subtitle">See how many hours you'd work for that purchase</p>

    <form id="form">
      <label for="price">Purchase Price ($)</label>
      <input type="number" id="price" step="0.01" min="0" placeholder="150.00" required>

      <label>How do you get paid?</label>
      <div class="toggle-group">
        <button type="button" class="toggle-btn active" data-type="hourly">Hourly</button>
        <button type="button" class="toggle-btn" data-type="yearly">Yearly Salary</button>
      </div>

      <div id="wage-section">
        <label for="wage">Your Hourly Wage ($)</label>
        <input type="number" id="wage" step="0.01" min="0.01" placeholder="25.00" required>
      </div>

      <div id="salary-section" style="display: none;">
        <label for="salary">Your Yearly Salary ($)</label>
        <input type="number" id="salary" step="1000" min="1000" placeholder="52000">
      </div>

      <button type="submit">Calculate</button>
    </form>

    <div class="result" id="result">
      <div class="hours" id="hours"></div>
      <div class="hours-label">hours of work</div>
      <div class="remark" id="remark"></div>
    </div>

    <div class="history" id="history-section">
      <div class="history-header">
        <span class="history-title">Recent Calculations</span>
        <button class="clear-btn" id="clear-history">Clear All</button>
      </div>
      <div class="history-list" id="history-list">
        <div class="history-empty">No calculations yet</div>
      </div>
    </div>
  </div>

  <script>
    let payType = 'hourly';

    // History functions
    function getHistory() {
      return JSON.parse(localStorage.getItem('purchaseHistory') || '[]');
    }

    function saveToHistory(price, hours, remark) {
      const history = getHistory();
      history.unshift({
        price,
        hours,
        remark,
        date: new Date().toLocaleDateString()
      });
      // Keep only last 10 items
      localStorage.setItem('purchaseHistory', JSON.stringify(history.slice(0, 10)));
      renderHistory();
    }

    function clearHistory() {
      localStorage.removeItem('purchaseHistory');
      renderHistory();
    }

    function renderHistory() {
      const history = getHistory();
      const listEl = document.getElementById('history-list');

      if (history.length === 0) {
        listEl.innerHTML = '<div class="history-empty">No calculations yet</div>';
        return;
      }

      listEl.innerHTML = history.map(item =>
        '<div class="history-item">' +
          '<span class="history-price">$' + item.price.toFixed(2) + '</span>' +
          '<span class="history-hours">' + item.hours + ' hrs</span>' +
        '</div>'
      ).join('');
    }

    // Initialize history on load
    renderHistory();

    // Clear history button
    document.getElementById('clear-history').addEventListener('click', clearHistory);

    // Toggle between hourly and yearly
    document.querySelectorAll('.toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        payType = btn.dataset.type;

        if (payType === 'hourly') {
          document.getElementById('wage-section').style.display = 'block';
          document.getElementById('salary-section').style.display = 'none';
          document.getElementById('wage').required = true;
          document.getElementById('salary').required = false;
        } else {
          document.getElementById('wage-section').style.display = 'none';
          document.getElementById('salary-section').style.display = 'block';
          document.getElementById('wage').required = false;
          document.getElementById('salary').required = true;
        }
      });
    });

    document.getElementById('form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const price = parseFloat(document.getElementById('price').value);

      let hourlyWage, yearlySalary;
      if (payType === 'hourly') {
        hourlyWage = parseFloat(document.getElementById('wage').value);
      } else {
        yearlySalary = parseFloat(document.getElementById('salary').value);
      }

      try {
        const res = await fetch('/calculate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ price, hourlyWage, yearlySalary })
        });
        const data = await res.json();

        const resultDiv = document.getElementById('result');
        const hoursDiv = document.getElementById('hours');
        const remarkDiv = document.getElementById('remark');

        if (data.error) {
          resultDiv.className = 'result show error';
          hoursDiv.textContent = data.error;
          document.querySelector('.hours-label').style.display = 'none';
          remarkDiv.style.display = 'none';
        } else {
          resultDiv.className = 'result show';
          hoursDiv.textContent = data.hours;
          document.querySelector('.hours-label').style.display = 'block';
          remarkDiv.textContent = data.remark;
          remarkDiv.style.display = 'block';
          // Save to history
          saveToHistory(price, data.hours, data.remark);
        }
      } catch (err) {
        console.error(err);
      }
    });
  </script>
</body>
</html>
  `);
});

app.post('/calculate', (req, res) => {
  const { price, hourlyWage, yearlySalary } = req.body;

  // Validate price
  if (price === undefined) {
    return res.status(400).json({
      error: 'Missing required field: price'
    });
  }

  // Need either hourlyWage or yearlySalary
  if (hourlyWage === undefined && yearlySalary === undefined) {
    return res.status(400).json({
      error: 'Missing required field: hourlyWage or yearlySalary'
    });
  }

  // Calculate effective hourly wage
  let effectiveHourlyWage;
  if (yearlySalary !== undefined) {
    if (yearlySalary <= 0) {
      return res.status(400).json({
        error: 'yearlySalary must be greater than 0'
      });
    }
    effectiveHourlyWage = yearlyToHourly(yearlySalary);
  } else {
    if (hourlyWage <= 0) {
      return res.status(400).json({
        error: 'hourlyWage must be greater than 0'
      });
    }
    effectiveHourlyWage = hourlyWage;
  }

  const hours = calculateHours(price, effectiveHourlyWage);
  const remark = getSarcasticRemark(hours);

  res.json({
    hours,
    remark,
    message: `This purchase costs you ${hours} hours of work.`
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
