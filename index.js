const odkazy = document.querySelectorAll('.odkaz')
odkazy.forEach(odkaz =>{
    odkaz.addEventListener('click', () =>{
        removeActiveClass()
        odkaz.classList.add('active')
    })
})
function removeActiveClass(){
    odkazy.forEach(odkaz =>{
        odkaz.classList.remove('active')
    }) 
}

