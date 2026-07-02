var myform = document.getElementById("myForm");
var myInput = document.getElementById("myInput");
var myItem = document.getElementById("myItem");

myForm.addEventListener("submit",
     function(event) {
    event.preventDefault()
    createItem(myInput.value)
})

function createItem(inputItems) {
    var items = `<li>${inputItems}
    <button onclick="deleteElement(this)">Delete</button> </li>`
    myItem.insertAdjacentHTML("beforeend", items);
    myInput.value = "";
    myInput.focus();
}

function deleteElement(ElementToDelete) {
    ElementToDelete.parentElement.remove();
}

if (myInput.value == "") {
    alert("Please enter a valid item.");
}