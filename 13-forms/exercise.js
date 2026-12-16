
/**
 * Reads the values from the form.
 */
export function readForm() {
  const name = document.querySelector("#name").value.trim();
  const price = Number(document.querySelector("#price").value);

  return { name, price };
}

/**
 * Empties both input boxes.
 */
export function clearForm() {
  document.querySelector("#name").value = "";
  document.querySelector("#price").value = "";
}

/**
 * Draws the product cards on the page.
 */
export function renderList(items) {
  const list = document.querySelector("#list");

  // Remove the old cards first
  list.innerHTML = "";

  // Create a card for every item
  items.forEach(item => {
    const card = document.createElement("li");
    card.classList.add("card");

    const heading = document.createElement("h3");
    heading.textContent = item.name;

    const priceParagraph = document.createElement("p");
    priceParagraph.classList.add("price");
    priceParagraph.textContent = `${item.price} EGP`;

    card.append(heading, priceParagraph);
    list.append(card);
  });
}

/**
 * Connects the form to the page.
 */
export function wireForm() {
  const form = document.querySelector("#product-form");
  const error = document.querySelector("#error");

  // This array stores our products
  const items = [];

  form.addEventListener("submit", event => {
    // Stop the page from refreshing
    event.preventDefault();

    // Read the inputs
    const product = readForm();

    // Check the product name
    if (product.name === "") {
      error.textContent = "Give the product a name.";
      return;
    }

    // Check the product price
    const priceInput = document.querySelector("#price").value;

    if (priceInput.trim() === "" || !Number.isFinite(product.price) || product.price <= 0) {
      error.textContent = "Give the product a price.";
      return;
    }

    // Everything is valid
    error.textContent = "";

    // Save the product
    items.push(product);

    // Display all products
    renderList(items);

    // Empty the input boxes
    clearForm();
  });
}
