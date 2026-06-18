function toggleTheme(){

document.body.classList.toggle(
"dark"
);

}


function navigatePage(
event,
section
){

event.preventDefault();

document
.getElementById(
section
)

.scrollIntoView({

behavior:
"smooth"

});

}