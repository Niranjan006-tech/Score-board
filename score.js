let h_score = 0
let g_score = 0
let h_El = document.getElementById('h_el')
let g_El = document.getElementById('g_el')

function hinc1(){
    h_score+=1
    h_El.textContent = h_score
}
function hinc2(){
    h_score+=2
    h_El.textContent = h_score
}
function hinc3(){
    h_score+=3
    h_El.textContent = h_score
}

function ginc1(){
    g_score+=1
    g_El.textContent = g_score
}
function ginc2(){
    g_score+=2
    g_El.textContent = g_score
}
function ginc3(){
    g_score+=3
    g_El.textContent = g_score
}