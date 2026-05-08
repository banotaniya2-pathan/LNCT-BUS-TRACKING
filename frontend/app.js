// ================= MAP =================

var map = L.map('map').setView(
[23.2599, 77.4126],
10
);

// ================= MAP LAYER =================

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{
attribution:'© OpenStreetMap'
}
).addTo(map);

// ================= BUS ICON =================

var busIcon = L.icon({

iconUrl:
'https://cdn-icons-png.flaticon.com/512/3448/3448339.png',

iconSize:[40,40]

});

// ================= STUDENT LOCATION =================

let studentLat;
let studentLng;

navigator.geolocation.getCurrentPosition(

(position)=>{

studentLat = position.coords.latitude;
studentLng = position.coords.longitude;

// Student Marker

L.marker([

studentLat,
studentLng

])

.addTo(map)

.bindPopup("You Are Here")

.openPopup();

}

);

// ================= ETA BOX =================

const etaBox =
document.getElementById("etaBox");
// ================= SELECTED BUS =================

let selectedBus = "KOLAR-1";

document
.getElementById("busSelect")

.addEventListener("change",(e)=>{

selectedBus = e.target.value;

});

// ================= DISTANCE FUNCTION =================

function calculateDistance(lat1,lng1,lat2,lng2){

let R = 6371;

let dLat = (lat2-lat1) * Math.PI/180;

let dLng = (lng2-lng1) * Math.PI/180;

let a =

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

let c = 2 * Math.atan2(

Math.sqrt(a),
Math.sqrt(1-a)

);

return R*c;

}

// ================= ROUTES =================

const routes = {

"VIDISHA":[

[23.52,77.81],
[23.48,77.75],
[23.42,77.68],
[23.36,77.60],
[23.30,77.50],
[23.25,77.41]

],

"SEHORE":[

[23.20,77.08],
[23.22,77.15],
[23.24,77.22],
[23.25,77.30],
[23.25,77.41]

],

"MANDIDEEP":[

[23.08,77.53],
[23.12,77.50],
[23.16,77.47],
[23.20,77.44],
[23.25,77.41]

],

"KOLAR":[

[23.18,77.46],
[23.20,77.45],
[23.22,77.44],
[23.24,77.42],
[23.25,77.41]

],

"LALGHATI":[

[23.27,77.36],
[23.27,77.38],
[23.26,77.39],
[23.25,77.40],
[23.25,77.41]

],

"KALPANA":[

[23.24,77.43],
[23.24,77.42],
[23.25,77.42],
[23.25,77.41]

]

};

// ================= DRAW ROUTES =================

L.polyline(routes.VIDISHA,
{color:'blue'}).addTo(map);

L.polyline(routes.SEHORE,
{color:'green'}).addTo(map);

L.polyline(routes.MANDIDEEP,
{color:'red'}).addTo(map);

L.polyline(routes.KOLAR,
{color:'orange'}).addTo(map);

L.polyline(routes.LALGHATI,
{color:'purple'}).addTo(map);

L.polyline(routes.KALPANA,
{color:'brown'}).addTo(map);

// ================= BUS LIST =================

const buses = [

{
name:"VIDISHA-1",
route:routes.VIDISHA
},

{
name:"VIDISHA-2",
route:routes.VIDISHA
},

{
name:"SEHORE-1",
route:routes.SEHORE
},

{
name:"SEHORE-2",
route:routes.SEHORE
},

{
name:"MANDIDEEP-1",
route:routes.MANDIDEEP
},

{
name:"MANDIDEEP-2",
route:routes.MANDIDEEP
},

{
name:"KOLAR-1",
route:routes.KOLAR
},

{
name:"KOLAR-2",
route:routes.KOLAR
},

{
name:"LALGHATI-1",
route:routes.LALGHATI
},

{
name:"LALGHATI-2",
route:routes.LALGHATI
},

{
name:"KALPANA-1",
route:routes.KALPANA
},

{
name:"KALPANA-2",
route:routes.KALPANA
}

];

// ================= CREATE MOVING BUSES =================

buses.forEach((bus,index)=>{

let i = 0;

let marker = L.marker(

bus.route[0],

{
icon:busIcon
}

)

.addTo(map)

.bindPopup(bus.name);

// Different Speed

setInterval(()=>{
    // Hide Unselected Buses

if(bus.name !== selectedBus){

marker.remove();

return;

}
else{

marker.addTo(map);

}

marker.setLatLng(
bus.route[i]
);

// ================= ETA =================

if(studentLat && studentLng){

let distance = calculateDistance(

studentLat,
studentLng,

bus.route[i][0],
bus.route[i][1]

);

let eta = (distance / 35) * 60;

// ================= ETA BOX =================

etaBox.innerHTML =

`

<h2>${bus.name}</h2>

<p>

Distance:
${distance.toFixed(2)} km

</p>

<p>

ETA:
${Math.round(eta)} min

</p>

`;

}

i++;

if(i >= bus.route.length){

i = 0;

}

},2000 + (index * 500));

});
