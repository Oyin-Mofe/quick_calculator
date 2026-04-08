const input1 = document.getElementById("input1")

const input2 = document.getElementById("input2")

const button = document.getElementById("btn")

const result = document.getElementById("ans")

button.onclick = function(){
   result.innerText = Number(input1.value) + Number(input2.value)
}
