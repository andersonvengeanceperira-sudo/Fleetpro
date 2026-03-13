function addDriver(){
let nome = document.getElementById("nome").value
let cnh = document.getElementById("cnh").value

let drivers = JSON.parse(localStorage.getItem("drivers")) || []
drivers.push({nome,cnh})
localStorage.setItem("drivers", JSON.stringify(drivers))
loadDrivers()
}

function loadDrivers(){
let drivers = JSON.parse(localStorage.getItem("drivers")) || []
let html = ""
drivers.forEach(d =>{
html += `<tr>
<td>${d.nome}</td>
<td>${d.cnh}</td>
</tr>`
})
document.getElementById("driverList").innerHTML = html
}
loadDrivers()