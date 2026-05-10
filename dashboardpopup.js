// SHOW AFTER 1 SECOND

setTimeout(() => {

    document
    .getElementById("popup")
    .classList.add("show");

},1000);


// CLOSE

function closePopup(){

    document
    .getElementById("popup")
    .classList.remove("show");

}

