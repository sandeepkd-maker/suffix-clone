const searchInput = document.querySelector(".search-input");

searchInput.addEventListener("keyup", function(){

    let filter = searchInput.value.toLowerCase();

    let products = document.querySelectorAll(".box");

    products.forEach(product => {

        let title = product.querySelector("h2").innerText.toLowerCase();

        if(title.includes(filter)){
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

});


let btn = document.querySelector("#theme-btn");

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});


let searchBtn = document.querySelector("#search-btn");

searchBtn.addEventListener("click", () => {

    let value = document.querySelector("#search-input").value;

    if(value === ""){
        alert("Please enter something!");
    }
    else{
        alert("You searched: " + value);
    }

});
