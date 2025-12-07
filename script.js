let searchForm = document.getElementById("searchForm");
let textInput = document.getElementById("text-input");
let searchButton = document.getElementById("search-btn");
let resultDiv = document.getElementById("result");
let showButton = document.getElementById("show-more");

let link = "https://api.unsplash.com/search/photos?page=1&query=office&client_id=c4drkYI2J-vmFtWrRPBjBo9Ge8K_uh5S7pAiQgRXNh8";


let keyword = "";
let page = 1;
let accessKey = "c4drkYI2J-vmFtWrRPBjBo9Ge8K_uh5S7pAiQgRXNh8";

async function searchImage() {
    keyword = textInput.value.trim();
    if (keyword == "") {
        alert("Please enter something...");
        return;
    }
    let url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=12`;

    let response = await fetch(url);



    if (page === 1) {
        resultDiv.innerHTML = "";
    }
    let data = await response.json();


    let results = data.results;



    results.map((result) => {
        let image = document.createElement("img");
        image.src = result.urls.small;
        let imageLink = document.createElement("a");
        imageLink.href = result.links.html;
        imageLink.target = "_blank";

        imageLink.appendChild(image);

        resultDiv.appendChild(imageLink);
    })

    showButton.style.display = "block";

}


searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    page = 1;
    searchImage();
    keyword = "";
});

showButton.addEventListener("click", () => {
    page++;
    searchImage();
})