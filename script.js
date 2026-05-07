// Gravity multipliers relative to Earth (1g) for each planet
const gravityFactors = {
  Mercury: 0.38,
  Venus: 0.91,
  Mars: 0.38,
  Jupiter: 2.34,
  Saturn: 1.06,
  Uranus: 0.92,
  Neptune: 1.19,
};

/**
 * toggleFacts - shows or hides a planet's fact list on the planets page.
 * @param {string} id - the id of the <ul> element to toggle
 * @param {HTMLElement} btn - the button that was clicked
 */
function toggleFacts(id, btn) {
  const el = document.getElementById(id);
  if (el.hidden) {
    el.hidden = false;
    btn.textContent = "Hide Facts";
  } else {
    el.hidden = true;
    btn.textContent = "Show Facts";
  }
}

/**
 * calcWeight - calculates what the user would weigh on other planets.
 * On the Earth page it shows results for all planets.
 * On the Mars page it shows the Mars result only.
 * @param {string} planet - either 'earth' or 'mars'
 */
function calcWeight(planet) {
  const input = document.getElementById(planet + "-input");
  const result = document.getElementById(planet + "-result");
  const weight = parseFloat(input.value);

  // Validate: weight must be a positive number
  if (!weight || weight <= 0) {
    result.innerHTML = "<strong>Error:</strong> Please enter a valid weight.";
    return;
  }

  if (planet === "earth") {
    // Build a list item for every planet using the gravity factors
    const rows = Object.entries(gravityFactors)
      .map(
        ([name, factor]) =>
          `<li><strong>${name}:</strong> ${(weight * factor).toFixed(1)} kg</li>`,
      )
      .join("");
    result.innerHTML = `<ul class="facts-list" style="margin-top:10px">${rows}</ul>`;
  } else if (planet === "mars") {
    // Mars page only shows the Mars result
    const final = (weight * gravityFactors.Mars).toFixed(1);
    result.innerHTML = `<strong>Result:</strong> On Mars, you would weigh ${final} kg!`;
  }
}
