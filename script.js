const container = document.getElementById("container");
const button = document.getElementById("btn");

function createGrid(size) {
    container.innerHTML = "";

    let squareSize = 960 / size;

    for (let i = 0; i < size * size; i++) {
        let div = document.createElement("div");
        div.classList.add("square");
        div.style.width = squareSize + "px";
        div.style.height = squareSize + "px";

        div.addEventListener("mouseover", function () {
            div.style.backgroundColor = "black";
        });

        container.appendChild(div);
    }
}

createGrid(16);
button.addEventListener("click", function () {
    let size = prompt("Enter number of squares per side (max 100):");

    if (size > 100) {
        alert("Maximum is 100!");
        return;
    }

    createGrid(size);
});