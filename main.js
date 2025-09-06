 var form = document.querySelector("form");
 var expenseList = document.querySelector(".expense-list");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    var expenseName = event.target[0].value;
    var expensePrice = event.target[1].value;


    var expenseDiv = document.createElement("div");


    expenseDiv.classList.add("expense-card");


    expenseDiv.innerHTML = `
         <h3> ${expenseName}</h3> 
         
         
         <h4> ${expensePrice} TL</h4>
         
         <img class= "delete-icon" src="./assets/trash.png" alt= "trash-icon"/>
          `;

          event.target[0].value = "";
          event.target[1].value = "";
          expenseList.appendChild(expenseDiv);
});

expenseList.addEventListener("click" , function (event){
    if(event.target.classList.contains("delete-icon")){

        event.target.parentElement.remove();
    }
});