async function getDog(){

const res = await fetch("https://dog.ceo/api/breeds/image/random")
const data = await res.json()

document.getElementById("dogImg").src = data.message

let breed = data.message.split("/")[4]

document.getElementById("breed").innerText = "Breed: " + breed
}
async function getJoke(){

const res = await fetch("https://official-joke-api.appspot.com/random_joke")
const data = await res.json()

document.getElementById("setup").innerText = data.setup
document.getElementById("punchline").innerText = data.punchline
}
async function getUser(){

const res = await fetch("https://randomuser.me/api/")
const data = await res.json()

const user = data.results[0]

document.getElementById("userImg").src = user.picture.large
document.getElementById("name").innerText = user.name.first + " " + user.name.last
document.getElementById("email").innerText = user.email
document.getElementById("country").innerText = user.location.country

}