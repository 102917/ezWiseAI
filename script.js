function checkScam(){

let msg=

document
.getElementById("message")
.value
.toLowerCase();

if(

msg.includes("otp")

||

msg.includes("urgent")

||

msg.includes("verify")

||

msg.includes("click")

||

msg.includes("bank account")

)

{

document
.getElementById("scamResult")
.innerHTML=

"⚠️ High scam risk detected.";

}

else{

document
.getElementById("scamResult")
.innerHTML=

"✅ No major scam indicators.";

}

}

function checkBudget(){

let budget=

Number(

document
.getElementById("budget")
.value

);

let spending=

Number(

document
.getElementById("spending")
.value

);

if(

spending>budget

)

{

document
.getElementById("budgetResult")
.innerHTML=

"⚠️ Overspending detected.";

}

else{

document
.getElementById("budgetResult")
.innerHTML=

"✅ Spending under control.";

}

}