let dailyCalories = 0;

function calculateAnalysis(){

let weight = document.getElementById("weight").value;
let height = document.getElementById("height").value;
let age = document.getElementById("age").value;
let gender = document.getElementById("gender").value;

let bmi = weight / ((height/100)*(height/100));

document.getElementById("bmi-val").innerText = bmi.toFixed(2);

if(bmi < 18.5){
document.getElementById("bmi-status").innerText = "Underweight";
}
else if(bmi < 25){
document.getElementById("bmi-status").innerText = "Normal Weight";
}
else{
document.getElementById("bmi-status").innerText = "Overweight";
}

if(gender == "male"){
dailyCalories = 10*weight + 6.25*height - 5*age + 5;
}
else{
dailyCalories = 10*weight + 6.25*height - 5*age - 161;
}

dailyCalories = Math.round(dailyCalories);

document.getElementById("need-val").innerText = dailyCalories;

document.getElementById("results").classList.remove("hidden");

}


function showPage2(){

document.getElementById("page1").classList.add("hidden");
document.getElementById("page2").classList.remove("hidden");

document.getElementById("daily-target").innerText = dailyCalories;

}


function calculateFood(){

let total = 0;

total += (idli.value||0)*60;
total += (dosa.value||0)*120;
total += (vada.value||0)*140;
total += (poori.value||0)*125;
total += (upma.value||0)*190;
total += (banana.value||0)*105;
total += (egg.value||0)*78;
total += (samosa.value||0)*250;
total += (apple.value||0)*95;
total += (orange.value||0)*62;
total += (milk.value||0)*150;
total += (bread.value||0)*80;
total += (rice.value||0)*206;
total += (chapati.value||0)*120;
total += (chicken.value||0)*240;
total += (paneer.value||0)*265;
total += (curd.value||0)*98;
total += (almonds.value||0)*70;
total += (pizza.value||0)*285;
total += (burger.value||0)*295;

document.getElementById("total-consumed").innerText = total;

if(total < dailyCalories*0.8){

document.getElementById("food-status").innerText = "Low Calorie Intake";
document.getElementById("food-review").innerText = "You should eat more healthy food.";

}
else if(total <= dailyCalories){

document.getElementById("food-status").innerText = "Normal Intake";
document.getElementById("food-review").innerText = "Good! Your calorie intake is balanced.";

}
else{

document.getElementById("food-status").innerText = "Over Calorie Intake";
document.getElementById("food-review").innerText = "You consumed more calories than required.";

}

}


function resetFood(){

document.getElementById("total-consumed").innerText = 0;
document.getElementById("food-status").innerText = "";
document.getElementById("food-review").innerText = "";

}


let water = 0;

function addWater(){

if(water < 8){
water++;
}

document.getElementById("water-count").innerText = water + " / 8 Glasses";

}


function removeWater(){

if(water > 0){
water--;
}

document.getElementById("water-count").innerText = water + " / 8 Glasses";

}