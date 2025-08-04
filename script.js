let a = prompt('ismgzn krting')
let b = prompt('rang bersh textga')
let c = prompt('bgcolor')


let h1 = document.querySelector('h1')
let body = document.querySelector('body')

body.appendChild(h1)

h1.textContent = a


h1.style.color = b
body.style.backgroundColor = c


