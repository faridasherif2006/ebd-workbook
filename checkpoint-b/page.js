
import { items } from "./items.js";

export function renderItems(list) {
  const productList = document.querySelector("#list");

  productList.innerHTML = "";

  list.forEach(item => {
    const li = document.createElement("li");
    li.classList.add("product");
    li.textContent = item.name;
    productList.append(li);
  });
}

export function matching() {
  return items.filter(item => item.category === "bags");
}

export function start() {
  renderItems(items);

  document.querySelector("#pick").addEventListener("click", () => {
    renderItems(matching());
  });
}

document.addEventListener("DOMContentLoaded", start);
