window.onload = function () {
    loadItems();
};

function addItem() {
    const input = document.getElementById("itemInput");
    const itemText = input.value.trim();

    if (itemText === "") {
        alert("Please enter an item");
        return;
    }

    createItem(itemText);

    saveItem(itemText);

    input.value = "";
}

function createItem(itemText) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = itemText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = function () {
        li.remove();
        deleteItem(itemText);
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("packingList").appendChild(li);
}

function saveItem(item) {
    let items = JSON.parse(localStorage.getItem("packingItems")) || [];

    items.push(item);

    localStorage.setItem("packingItems", JSON.stringify(items));
}

function loadItems() {
    let items = JSON.parse(localStorage.getItem("packingItems")) || [];

    items.forEach(function(item) {
        createItem(item);
    });
}

function deleteItem(item) {
    let items = JSON.parse(localStorage.getItem("packingItems")) || [];

    items = items.filter(i => i !== item);

    localStorage.setItem("packingItems", JSON.stringify(items));
}