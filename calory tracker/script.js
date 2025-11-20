const foodtable = document.getElementById("foodtable");
const totalCalories = document.getElementById("totalcalories");
let foods = [];
function addFood(){
    let fooditem = document.getElementById("fooditem").value;
    let calory = document.getElementById("Calories").value;
    if(fooditem && !isNaN(calory)){
        const food = {fooditem, calory };
        foods.push(food);
        updateTable();
        fooditem = '';
        calory = '';
        console.log(foods);
    }
    else{
        alert("Please enter a valid food item and calories");
        
    }
}
function updateTable(){
    foodtable.innerHTML = `<tr>
        <th>Food Item</th>
        <th>Calories</th>
        <th>Action</th>
    </tr>`;
    let TotalCalories = 0;

    foods.forEach((food, index) => {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${food.fooditem}</td>
            <td>${food.calory}</td>
            <td><button onclick="deleteBTN(${index}) ">Delete</button>
            <button onclick="editfood(${index})">Edit</button>
            </td>
            
        `;
        foodtable.appendChild(row);
        TotalCalories+=parseInt(food.calory);
    });
    totalCalories.textContent = TotalCalories;
};

function editfood(index){
    const FOOD = foods[index];
    const newFoodItem = prompt("Enter new food item:", FOOD.fooditem)
    const newCalories = parseInt(prompt("Enter new calories:", FOOD.calory))

    if(newFoodItem && !isNaN(newCalories)){
        FOOD.fooditem = newFoodItem;
        FOOD.calory = newCalories;
        updateTable();
        
    }
    else{
        alert("Please enter a valid food item and calories");
        
    }
}

function deleteBTN(index){
    foods.splice(index, 1);
    updateTable()
}