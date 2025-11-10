//public/js/home.js
// document.querySelector("#searchByKeywordForm").addEventListener("submit", validateKeyword);

// function validateKeyword(){
//     let keyword = document.querySelector("input[name=keyword").value;
//     if(keyword.length < 3){
//         alert("keyword must be longer than 2 characters");
//         event.preventDefault();
//     }
// }

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("searchByKeywordForm");
    const keywordInput = document.getElementById("keyword");
    const errorMsg = document.getElementById("errorMsg");

    form.addEventListener("submit", (e) => {
        const keyword = keywordInput.value.trim();

        if(keyword.length < 3){
            e.preventDefault();
            errorMsg.textContent = "Keyword must be at least 3 characters long.";
            return;
        }

        //clear message if valid
        errorMsg.textContent = "";
    }); // form.addEventListener(...



}); // document.addEventListener("DOMContentLoaded", () => {