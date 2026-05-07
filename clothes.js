const app = document.getElementById("app");
let historyStack = [];

/* HOME */
function renderHome() {
  historyStack = [];

  app.innerHTML = `
    <h2>Categories</h2>

    <input
      type="text"
      id="homeSearch"
      placeholder="Search menu..."
    >

    <div class="search-results"></div>

    <div class="categories"></div>
  `;

  const categoriesDiv = document.querySelector(".categories");
  const resultsDiv = document.querySelector(".search-results");

  // Get unique categories
  const categories = [...new Set(items.map(i => i.category))];

  // Create category buttons
  categories.forEach(cat => {
    const btn = document.createElement("button");

    btn.className = "category-btn";
    btn.innerText = cat;

    btn.onclick = () => renderCategory(cat);

    categoriesDiv.appendChild(btn);
  });

  // Search functionality
  function updateSearch() {
    const value =
      document.getElementById("homeSearch")
      .value
      .toLowerCase()
      .trim();

    resultsDiv.innerHTML = "";

    // If search empty → don't show results
    if (!value) return;

    // Filter matching items
    const filtered = items.filter(item =>
      item.name.toLowerCase().includes(value)
    );

    // No results found
    if (filtered.length === 0) {
      resultsDiv.innerHTML = `
        <div class="no-results">
          No items found
        </div>
      `;
      return;
    }

    // Create search result items
    filtered.forEach(item => {
      const div = document.createElement("div");

      div.className = "search-item";

      div.innerHTML = `
        <strong>${item.name}</strong>
        <div class="search-category">
          ${item.category}
        </div>
      `;

      // Open detail page
      div.onclick = () =>
        renderDetail(item, renderHome);

      resultsDiv.appendChild(div);
    });
  }

  document
    .getElementById("homeSearch")
    .oninput = updateSearch;
}

/* CATEGORY PAGE */
function renderCategory(category) {

  // Save previous page for back button
  historyStack.push(renderHome);

  app.innerHTML = `
    <h2>${category}</h2>

    <div class="controls">

      <input
        type="text"
        id="search"
        placeholder="Search..."
      >

      <select id="filterType">
        <option value="">All</option>
        <option value="Veg">Veg</option>
        <option value="Non-Veg">Non-Veg</option>
      </select>

      <select id="filterSpice">
        <option value="">All Spice</option>
        <option value="None">None</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

    </div>

    <div class="grid"></div>
  `;

  const grid = document.querySelector(".grid");

  function update() {

    const search =
      document.getElementById("search")
      .value
      .toLowerCase();

    const type =
      document.getElementById("filterType")
      .value;

    const spice =
      document.getElementById("filterSpice")
      .value;

    // Filter items
    const filtered = items.filter(item =>

      item.category === category &&

      item.name
        .toLowerCase()
        .includes(search) &&

      (type ? item.type === type : true) &&

      (spice ? item.spice === spice : true)

    );

    grid.innerHTML = "";

    // No results
    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="no-results">
          No matching items found
        </div>
      `;
      return;
    }

    // Create cards
    filtered.forEach(item => {

      const card = document.createElement("div");

      card.className = "card";

      card.innerHTML = `
        <img
          src="${item.img || 'Images/placeholder.jpg'}"
          loading="lazy"
          alt="${item.name}"
        >

        <div class="card-content">

          <h4>${item.name}</h4>

          ${
            item.serving
              ? `<div>${item.serving}</div>`
              : ""
          }

          ${
            item.spice
              ? `<div>Spice: ${item.spice}</div>`
              : ""
          }

        </div>
      `;

      // Open detail page
      card.onclick = () =>
        renderDetail(
          item,
          () => renderCategory(category)
        );

      grid.appendChild(card);
    });
  }

  document.getElementById("search").oninput = update;

  document.getElementById("filterType").onchange = update;

  document.getElementById("filterSpice").onchange = update;

  update();
}

/* DETAIL PAGE */
function renderDetail(item, backFn = renderHome) {

  // Save previous page
  historyStack.push(backFn);

  app.innerHTML = `
    <div class="detail">

      <img
        src="${item.img || 'Images/placeholder.jpg'}"
        alt="${item.name}"
      >

      <h2>${item.name}</h2>

      ${
        item.desc
          ? `<p>${item.desc}</p>`
          : ""
      }

      ${
        item.serving
          ? `<p><strong>${item.serving}</strong></p>`
          : ""
      }

      ${
        item.spice
          ? `<p>Spice: ${item.spice}</p>`
          : ""
      }

      ${
        item.category
          ? `<p>Category: ${item.category}</p>`
          : ""
      }

    </div>
  `;
}

/* BACK BUTTON */
function goBack() {

  const last = historyStack.pop();

  if (last) {
    last();
  } else {
    renderHome();
  }
}

/* INITIAL LOAD */
renderHome();