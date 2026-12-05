/* =====================================================
👙 PROYECTO BIKINI 2028
Sistema principal
Parte A
===================================================== */


/* ==========================
 CONFIGURACIÓN
========================== */


const CONFIG = {

startWeight:90.7,

goalWeight:70,

height:1.77,

summer:"2027-12-21"

};





/* ==========================
 BASE DE DATOS
========================== */


const defaultData={


profile:{

name:"Rocío"

},



weight:{


current:90.7,


history:[

{

date:"Inicio",

value:90.7

}

]


},



habits:{


water:0,

steps:0,

sleep:0


},




checklist:{


water:false,

protein:false,

vegetables:false,

steps:false,

sleep:false


},




measurements:{


history:[]

},



calendar:{},



achievements:[]



};





let appData =

JSON.parse(

localStorage.getItem(
"bikini2028"
)

)

||

defaultData;






/* ==========================
 GUARDAR
========================== */


function saveData(){


localStorage.setItem(

"bikini2028",

JSON.stringify(appData)

);


}





/* ==========================
 ATAJO HTML
========================== */


function $(id){

return document.getElementById(id);

}






/* ==========================
 FECHA
========================== */


function today(){


return new Date()

.toLocaleDateString(

"es-CL",

{

day:"numeric",

month:"long",

year:"numeric"

}

);


}







/* ==========================
 INICIO DASHBOARD
========================== */


function loadDashboard(){



if($("today")){


$("today").innerHTML=today();


}




$("currentWeight").innerHTML=

appData.weight.current.toFixed(1);





$("remaining").innerHTML=

(

appData.weight.current

-

CONFIG.goalWeight

)

.toFixed(1);




calculateBMI();



updateProgress();



}







/* ==========================
 IMC
========================== */


function calculateBMI(){



const bmi=

appData.weight.current /

(

CONFIG.height *

CONFIG.height

);



$("imc").innerHTML=

bmi.toFixed(1);



}








/* ==========================
 PROGRESO PESO
========================== */


function updateProgress(){



const lost=

CONFIG.startWeight -

appData.weight.current;



const total=

CONFIG.startWeight -

CONFIG.goalWeight;




let percent=

(lost/total)*100;




if(percent<0)

percent=0;



if(percent>100)

percent=100;





$("progressFill").style.width=

percent+"%";




$("progressText").innerHTML=

percent.toFixed(0)

+

"% completado";



}








/* ==========================
 CUENTA VERANO
========================== */


function summerCountdown(){



const target=

new Date(CONFIG.summer);



const now=

new Date();



const diff=

target-now;



const days=

Math.ceil(

diff/(1000*60*60*24)

);




if($("countdown")){


$("countdown").innerHTML=

days+

" días";


}


}








/* ==========================
 PESO
========================== */


function saveWeight(){



const value=

Number(

$("weightInput").value

);



if(!value){

alert(

"Ingresa un peso"

);

return;

}




appData.weight.current=value;




appData.weight.history.push({


date:today(),


value:value


});





saveData();



loadDashboard();



if(typeof createChart==="function"){

createChart();

}




$("weightInput").value="";



}








/* ==========================
 HÁBITOS
========================== */


function loadHabits(){



$("waterValue").innerHTML=

appData.habits.water;



$("stepsValue").innerHTML=

appData.habits.steps.toLocaleString();




$("sleepValue").innerHTML=

appData.habits.sleep;



}







function addWater(){



appData.habits.water++;



saveData();



loadHabits();



}



function removeWater(){



if(appData.habits.water>0){


appData.habits.water--;


}



saveData();



loadHabits();



}





function saveSteps(){



let value=

Number(

$("stepsInput").value

);



if(value){


appData.habits.steps=value;



saveData();



loadHabits();


}


}




function saveSleep(){



let value=

Number(

$("sleepInput").value

);



if(value){


appData.habits.sleep=value;



saveData();



loadHabits();


}


}
/* =====================================================
   👙 PROYECTO BIKINI 2028
   Sistema principal
   Parte B
===================================================== */



/* ==========================
 CHECKLIST
========================== */


const checklistMap={

agua:"water",

proteina:"protein",

verduras:"vegetables",

pasos:"steps",

sueno:"sleep"

};



function loadChecklist(){


Object.keys(checklistMap)

.forEach(id=>{


const element=$(id);


if(element){


element.checked=

appData.checklist[
checklistMap[id]
];



element.addEventListener(
"change",
()=>{


appData.checklist[
checklistMap[id]
]=element.checked;



saveData();


}

);



}



});


}







/* ==========================
 MEDIDAS CORPORALES
========================== */


function saveMeasures(){



const measure={


date:today(),


waist:Number($("waistInput").value),


hip:Number($("hipInput").value),


thigh:Number($("thighInput").value),


arm:Number($("armInput").value)


};



appData.measurements.history.push(measure);



saveData();



alert(
"✨ Medidas guardadas"
);



}









/* ==========================
 RECOMPENSAS
========================== */


const rewards=[


{

weight:88,

icon:"🌱",

title:"Primer cambio",

gift:"Algo pequeño para cuidarme"

},


{

weight:85,

icon:"✨",

title:"Nueva versión",

gift:"Un detalle para mi Glow Up"

},


{

weight:80,

icon:"🌸",

title:"Mitad del camino",

gift:"Experiencia de autocuidado"

},


{

weight:75,

icon:"👙",

title:"Modo verano",

gift:"Mi bikini soñado"

},


{

weight:70,

icon:"👑",

title:"Glow Up desbloqueado",

gift:"Celebración especial"

}


];

function loadRewards(){



const container=$("rewardsGrid");



if(!container)return;



container.innerHTML="";




rewards.forEach(item=>{


const unlocked=

appData.weight.current<=item.weight;



container.innerHTML+=`


<div class="reward-card 
${unlocked?"unlocked":"locked"}">


<div class="reward-icon">

${item.icon}

</div>


<h3>
${item.title}
</h3>


<h2>
${item.weight} kg
</h2>


<p>

${unlocked?

"🎉 Desbloqueado":

"🔒 Bloqueado"

}

</p>


<small>

${item.gift}

</small>


</div>

`;


});



}









/* ==========================
 CALENDARIO
========================== */


let calendarDate=new Date();




function loadCalendar(){



const grid=$("calendarGrid");



if(!grid)return;



grid.innerHTML="";



const year=

calendarDate.getFullYear();



const month=

calendarDate.getMonth();




$("monthTitle").innerHTML=

calendarDate.toLocaleDateString(
"es-CL",
{

month:"long",

year:"numeric"

}

);





const first=

new Date(
year,
month,
1
)
.getDay();



const total=

new Date(
year,
month+1,
0
)
.getDate();




let empty=

first===0?6:first-1;



for(let i=0;i<empty;i++){

grid.innerHTML+="<div></div>";

}



for(let d=1;d<=total;d++){



const key=

`${year}-${month+1}-${d}`;



const good=

appData.calendar[key];



grid.innerHTML+=`


<div

class="day
${good?"good":""}"

onclick="toggleDay('${key}')"

>

${d}

</div>


`;

}



calculateMonthProgress();



}







function toggleDay(date){



appData.calendar[date]=

!appData.calendar[date];



saveData();



loadCalendar();



}





function changeMonth(value){



calendarDate.setMonth(

calendarDate.getMonth()+value

);



loadCalendar();



}





function calculateMonthProgress(){



const days=

Object.values(
appData.calendar
);



const completed=

days.filter(
x=>x
)
.length;



const percent=

days.length?

(completed/days.length)*100

:0;



if($("monthProgress")){


$("monthProgress").innerHTML=

percent.toFixed(0)

+

"% de constancia";


}



if($("currentStreak")){


$("currentStreak").innerHTML=

calculateStreak();


}



}




function calculateStreak(){



let streak=0;



const dates=

Object.keys(
appData.calendar
)
.sort()
.reverse();



for(let d of dates){


if(appData.calendar[d]){


streak++;


}

else{


break;


}


}



return streak;


}









/* ==========================
 PROYECCIÓN
========================== */


function calculateProjection(){



const history=

appData.weight.history;



if(history.length<2)return;



const start=

history[0].value;



const current=

appData.weight.current;



const lost=

start-current;



if(lost<=0)return;



const weeks=

(

current-CONFIG.goalWeight

)

/

(lost/4);



const future=

new Date();



future.setDate(

future.getDate()+weeks*7

);



$("futureWeight").innerHTML=

CONFIG.goalWeight+

" kg";



$("futureDate").innerHTML=

"Meta aproximada: "+

future.toLocaleDateString(
"es-CL"
);


}









/* ==========================
 GRÁFICO
========================== */


let weightChart;



function createChart(){



const canvas=$("weightChart");



if(!canvas)return;



const labels=

appData.weight.history.map(
x=>x.date
);



const values=

appData.weight.history.map(
x=>x.value
);



if(weightChart){

weightChart.destroy();

}



weightChart=

new Chart(
canvas,
{

type:"line",


data:{


labels:labels,


datasets:[

{


label:"Peso kg",


data:values,


borderWidth:3,


tension:.3


}

]


},


options:{


responsive:true


}


}

);


}









/* ==========================
 MODO OSCURO
========================== */


function toggleDark(){


document.body.classList.toggle(
"dark"
);



localStorage.setItem(

"darkMode",

document.body.classList.contains(
"dark"
)

);


}





function loadTheme(){



if(

localStorage.getItem(
"darkMode"
)==="true"

){


document.body.classList.add(
"dark"
);


}


}









/* ==========================
 RESPALDO
========================== */


function exportData(){



const blob=

new Blob(

[

JSON.stringify(
appData,
null,
2
)

],

{

type:"application/json"

}

);



const link=

document.createElement("a");



link.href=

URL.createObjectURL(blob);



link.download=

"Proyecto_Bikini_2028.json";



link.click();



}





function importData(){



const file=

$("importFile").files[0];



if(!file)return;



const reader=

new FileReader();



reader.onload=function(e){



appData=

JSON.parse(
e.target.result
);



saveData();



location.reload();



};



reader.readAsText(file);



}









/* ==========================
 FRASE
========================== */


function motivationalQuote(){



const quotes=[


"Cada día cuenta 💗",


"✨ Estoy construyendo mi mejor versión",


"Tu futuro yo te agradecerá esto 👙",


"💗 Pequeños hábitos crean grandes cambios",


 "👑 Mi Glow Up comienza conmigo", 


"Proyecto Bikini 2028 en construcción 🌸"


];

$("quote").innerHTML=

quotes[
Math.floor(
Math.random()*quotes.length
)
];


}



/* ==========================
 INICIO APP
========================== */


window.onload=function(){



loadTheme();


loadDashboard();


summerCountdown();


loadHabits();


loadChecklist();


loadRewards();


loadCalendar();


calculateProjection();


createChart();


motivationalQuote();



};
