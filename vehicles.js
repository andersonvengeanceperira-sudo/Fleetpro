function addVehicle(){
let placa = document.getElementById("placa").value
let modelo = document.getElementById("modelo").value
let ano = document.getElementById("ano").value
let km = document.getElementById("km").value

let vehicles = JSON.parse(localStorage.getItem("vehicles")) || []
vehicles.push({placa,modelo,ano,km})
localStorage.setItem("vehicles", JSON.stringify(vehicles))
loadVehicles()
}

function loadVehicles(){
let vehicles = JSON.parse(localStorage.getItem("vehicles")) || []
let html = ""
vehicles.forEach(v =>{
html += `<tr>
<td>${v.placa}</td>
<td>${v.modelo}</td>
<td>${v.ano}</td>
<td>${v.km}</td>
</tr>`
})
document.getElementById("vehicleList").innerHTML = html
}
loadVehicles()