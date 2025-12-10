let list = document.querySelectorAll(".navigation li");
console.log(list);

function activelink(){
    list.forEach((item) =>{
        item.classList.remove("hovered");
    });
    this.classlist.add("hovered");
}

//Menu toggle

let toggle = document.querySelector(".toggle");
let navigation = document.querySelector(".navigation");
let main = document.querySelector(".main");

toggle.onclick = function (){
    navigation.classList.toggle("active");
    main.classList.toggle("active");
};



