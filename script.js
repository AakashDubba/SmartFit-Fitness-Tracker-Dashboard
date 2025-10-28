let chart;

document.getElementById("fitnessForm").addEventListener("submit", function(e) {
  e.preventDefault();
  
  const weight = parseFloat(document.getElementById("weight").value);
  const goal = document.getElementById("goal").value;
  const planDiv = document.getElementById("plan");
  
  let plan = "";

  if (goal === "gain") {
    plan = `
      <h3>AI Suggested Plan for Weight Gain</h3>
      <ul>
        <li>Eat 300–500 extra calories daily</li>
        <li>High-protein diet with eggs, milk, and oats</li>
        <li>Workout: Strength training 5x/week</li>
        <li>Rest and sleep 8 hours</li>
      </ul>
    `;
  } else if (goal === "lose") {
    plan = `
      <h3>AI Suggested Plan for Weight Loss</h3>
      <ul>
        <li>Reduce 400–600 calories/day</li>
        <li>Cardio & HIIT workouts 4x/week</li>
        <li>Hydration target: 3.5L/day</li>
        <li>Sleep early, manage stress</li>
      </ul>
    `;
  } else {
    plan = `
      <h3>AI Suggested Plan for Maintenance</h3>
      <ul>
        <li>Balance calories in/out</li>
        <li>Workout: 3–4x/week mixed training</li>
        <li>Keep meals balanced</li>
        <li>Stay active & track hydration</li>
      </ul>
    `;
  }

  planDiv.innerHTML = plan;
  generateChart(weight, goal);
});

function generateChart(weight, goal) {
  const ctx = document.getElementById('progressChart').getContext('2d');

  // Simulate AI-generated progress data
  let data = [];
  let progress = goal === "gain" ? weight : goal === "lose" ? weight : weight;
  
  for (let i = 0; i < 7; i++) {
    if (goal === "gain") progress += Math.random() * 0.2;
    else if (goal === "lose") progress -= Math.random() * 0.3;
    data.push(parseFloat(progress.toFixed(1)));
  }

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'AI Weekly Weight Progress (kg)',
        data: data,
        borderColor: '#00bcd4',
        backgroundColor: 'rgba(0,188,212,0.2)',
        fill: true,
        tension: 0.3,
      }]
    },
    options: {
      scales: {
        y: { beginAtZero: false }
      }
    }
  });
}
