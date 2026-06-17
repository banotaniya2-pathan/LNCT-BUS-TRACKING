// ================= MAP =================
const map = L.map('map').setView(
[23.2511,77.5248],
11
);

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{
attribution:'© OpenStreetMap'
}
).addTo(map);

// ================= BUS ICON =================
const bus1Icon = L.icon({

iconUrl:
'https://cdn-icons-png.flaticon.com/512/684/684908.png',

iconSize:[40,40]

});

const bus2Icon = L.icon({

iconUrl:
'https://cdn-icons-png.flaticon.com/512/252/252025.png',

iconSize:[40,40]
});

// ================= STOPS =================
const areaStops = {
KOLAR:[
"Sarvdharam",
"Kali Mata Mandir",
"Kolar Guest House"
],

MANDIDEEP:[
"Mandideep",
"Samardha",
"11 Mile"
],

SEHORE:[
"Sehore Bus Stand",
"Bairagarh",
"Lalghati"
],

VIDISHA:[
"Vidisha City Center",
"Raisen"
],

INDRAPURI:[
"Gautam Nagar",
"Rachna Nagar",
"Subhash Nagar Fatak"
]

};
const routeStops = {

KOLAR:[
"LNCT",
"Sarvdharam",
"Kali Mata Mandir",
"Kolar Guest House"
],

MANDIDEEP:[
"LNCT",
"11 Mile",
"Samardha",
"Mandideep"
],

SEHORE:[
"LNCT",
"Lalghati",
"Bairagarh",
"Sehore Bus Stand"
],

VIDISHA:[
"LNCT",
"Raisen",
"Vidisha City Center"
],

INDRAPURI:[
"LNCT",
"Subhash Nagar Fatak",
"Rachna Nagar",
"Gautam Nagar"
]

};

// ================= STOP COORDINATES =================

const stopCoords = {

"Sarvdharam":[23.205,77.430],
"Kali Mata Mandir":[23.215,77.440],
"Kolar Guest House":[23.181,77.452],

"Mandideep":[23.080,77.530],
"Samardha":[23.145,77.528],
"11 Mile":[23.185,77.526],

"Sehore Bus Stand":[23.203,77.084],
"Bairagarh":[23.280,77.350],
"Lalghati":[23.270,77.380],

"Vidisha City Center":[23.520,77.806],
"Raisen":[23.330,77.780],

"Gautam Nagar":[23.260,77.430],
"Rachna Nagar":[23.258,77.450],
"Subhash Nagar Fatak":[23.255,77.470]

};

// ================= AREA SELECT =================

const areaSelect =
document.getElementById(
"areaSelect"
);

const stopSelect =
document.getElementById(
"stopSelect"
);

areaSelect.addEventListener(

"change",

()=>{

let area =
areaSelect.value;

stopSelect.innerHTML =
'<option value="">Select Stop</option>';

areaStops[area].forEach(stop=>{

let option =
document.createElement("option");

option.value = stop;
option.textContent = stop;

stopSelect.appendChild(option);

});

}

);

// ================= BUS DATA =================
const buses = {

// ================= KOLAR =================

"KOLAR-1":{

speed:30,

route:[
[23.2511,77.5248],
[23.2300,77.5000],
[23.2050,77.4300],
[23.1810,77.4520]
]

},

"KOLAR-2":{

speed:25,

route:[
[23.2511,77.5248],
[23.2400,77.5100],
[23.2150,77.4400],
[23.1810,77.4520]
]

},

// ================= MANDIDEEP =================

"MANDIDEEP-1":{

speed:32,

route:[
[23.2511,77.5248],
[23.1850,77.5260],
[23.1450,77.5280],
[23.0800,77.5300]
]

},

"MANDIDEEP-2":{

speed:28,

route:[
[23.2511,77.5248],
[23.1900,77.5270],
[23.1500,77.5290],
[23.0800,77.5300]
]

},

// ================= SEHORE =================

"SEHORE-1":{

speed:35,

route:[
[23.2511,77.5248],
[23.2700,77.3800],
[23.2800,77.3500],
[23.2030,77.0840]
]

},

"SEHORE-2":{

speed:30,

route:[
[23.2511,77.5248],
[23.2650,77.3900],
[23.2750,77.3600],
[23.2030,77.0840]
]

},

// ================= VIDISHA =================

"VIDISHA-1":{

speed:40,

route:[
[23.2511,77.5248],
[23.3300,77.7800],
[23.5200,77.8060]
]

},

"VIDISHA-2":{

speed:36,

route:[
[23.2511,77.5248],
[23.3500,77.7600],
[23.5200,77.8060]
]

},

// ================= INDRAPURI =================

"INDRAPURI-1":{

speed:25,

route:[
[23.2511,77.5248],
[23.2550,77.4700],
[23.2580,77.4500],
[23.2600,77.4300]
]

},

"INDRAPURI-2":{

speed:22,

route:[
[23.2511,77.5248],
[23.2540,77.4750],
[23.2570,77.4550],
[23.2600,77.4300]
]

}
};
const startPosition = {

"KOLAR-1":2,
"KOLAR-2":0,

"MANDIDEEP-1":2,
"MANDIDEEP-2":0,

"SEHORE-1":2,
"SEHORE-2":0,

"VIDISHA-1":2,
"VIDISHA-2":0,

"INDRAPURI-1":2,
"INDRAPURI-2":0

};
// ================= MARKERS =================

let bus1Marker;
let bus2Marker;

let stopMarker;

// ================= DISTANCE =================

function calculateDistance(

lat1,
lng1,
lat2,
lng2

){

const R = 6371;

const dLat =
(lat2-lat1) * Math.PI/180;

const dLng =
(lng2-lng1) * Math.PI/180;

const a =

Math.sin(dLat/2) *
Math.sin(dLat/2)

+

Math.cos(lat1*Math.PI/180)

*

Math.cos(lat2*Math.PI/180)

*

Math.sin(dLng/2)

*

Math.sin(dLng/2);

const c =
2*Math.atan2(
Math.sqrt(a),
Math.sqrt(1-a)
);

return R*c;
}
// ================= SELECTED STOP =================

let selectedStop = null;

stopSelect.addEventListener(

"change",

()=>{

selectedStop =
stopSelect.value;

if(!selectedStop) return;

// REMOVE OLD STOP MARKER

if(stopMarker){

map.removeLayer(stopMarker);

}

// CREATE STOP MARKER

stopMarker = L.marker(

stopCoords[selectedStop]

)

.addTo(map)

.bindPopup(
selectedStop
)

.openPopup();

// START COMPARISON

startComparison();

}

);

// ================= START COMPARISON =================
function startComparison(){

let area =
areaSelect.value;

if(!area) return;

const bus1 =
buses[area + "-1"];

const bus2 =
buses[area + "-2"];

if(bus1Marker){
map.removeLayer(bus1Marker);
}

if(bus2Marker){
map.removeLayer(bus2Marker);
}

bus1Marker =
L.marker(
bus1.route[0],
{
icon:bus1Icon
}
).addTo(map);

bus2Marker =
L.marker(
bus2.route[0],
{
icon:bus2Icon
}
).addTo(map);

document.getElementById(
"bus1Name"
).innerHTML =
area + "-1";

document.getElementById(
"bus2Name"
).innerHTML =
area + "-2";

moveBus(
bus1,
bus1Marker,
"bus1",
area + "-1"
);

moveBus(
bus2,
bus2Marker,
"bus2",
area + "-2"
);
}

// ================= MOVE BUS =================
function moveBus(

bus,
marker,
prefix,
busName

){

let index =
startPosition[busName] || 0;

let area =
areaSelect.value;

const interval =
setInterval(()=>{

// ROUTE END

if(index >= bus.route.length){

clearInterval(interval);

document.getElementById(
prefix + "Status"
).innerHTML =
"Arrived";

document.getElementById(
prefix + "Distance"
).innerHTML =
"0 km";

document.getElementById(
prefix + "ETA"
).innerHTML =
"0 min";

return;

}

// MOVE MARKER

marker.setLatLng(
bus.route[index]
);

// CURRENT BUS LOCATION

const busLat =
bus.route[index][0];

const busLng =
bus.route[index][1];

// SELECTED STOP LOCATION

const stopLat =
stopCoords[selectedStop][0];

const stopLng =
stopCoords[selectedStop][1];
console.log("Selected Stop:", selectedStop);
console.log("Stop Coords:", stopCoords[selectedStop]);

// DISTANCE

let distance =
calculateDistance(

busLat,
busLng,

stopLat,
stopLng

);

// ROAD FACTOR

distance =
distance * 1.2;

// ETA

let eta =

(distance /
bus.speed)

* 60;

// ARRIVAL CONDITION

if(distance < 0.5){

distance = 0;

eta = 0;

}

// CURRENT STOP

document.getElementById(
prefix + "Current"
).innerHTML =

routeStops?.[area]?.[
Math.min(
index,
routeStops[area].length-1
)
]
||
"Reached";

// DISTANCE

document.getElementById(
prefix + "Distance"
).innerHTML =

distance.toFixed(1)
+ " km";

// ETA

document.getElementById(
prefix + "ETA"
).innerHTML =

Math.ceil(eta)
+ " min";

// STATUS

if(distance === 0){

document.getElementById(
prefix + "Status"
).innerHTML =
"Arrived";

}
else{

document.getElementById(
prefix + "Status"
).innerHTML =
"Running";

}

// RECOMMENDED BUS

updateRecommendation();

// NEXT POINT

index++;

},3000);

}

// ================= RECOMMENDATION =================

function updateRecommendation(){

let eta1 = parseInt(

document.getElementById(
"bus1ETA"
).innerText

) || 999;

let eta2 = parseInt(
 document.getElementById(
"bus2ETA"
).innerText

) || 999;
let area = areaSelect.value;

document.getElementById(
"recommendedBus"
).innerHTML =
eta1 <= eta2
?
`Recommended Bus: ${area}-1`
:
`Recommended Bus: ${area}-2`;}
console.log("APP JS LOADED");