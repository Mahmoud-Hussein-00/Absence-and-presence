let input1 = document.querySelector(".input1"); 
let input2 = document.querySelector(".input2"); 
let add = document.querySelector(".add");
let remove = document.querySelector(".remove");
let check = document.querySelector(".check");
let show = document.querySelector(".show");
let result = document.querySelector(".result");
let buttons = document.querySelectorAll("button");
let ok = document.querySelector(".ok");
let searchInput = document.querySelector(".search");
let searchBtn = document.querySelector(".search-btn");
let searchResult = document.querySelector(".search-result");
let ok2 = document.querySelector(".ok2");
let format = document.querySelector(".format");


let day=new Date().getDate();
let month=new Date().getMonth()+1;
let year=new Date().getFullYear();
let today = `${day}-${month}-${year}`;
input1.value = today;

buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        clear_result(); 
        if (e.target.classList.contains("check")) {
            check_item();
        }
        if (e.target.classList.contains("add")) {
            add_item();
        }
        if (e.target.classList.contains("remove")) {
            remove_item();
        }
        if (e.target.classList.contains("show")) {
            show_item();
        }
        if (e.target.classList.contains("search-btn")) {
            search_item();
        }
    });
});



function check_item() {
    let date = input1.value || today; 
    if (date !== "" && input2.value !== "") {
        let items = JSON.parse(localStorage.getItem(date)) || {};
        if (items[input2.value]) {
            result.innerHTML = "العنصر موجود في تاريخ " +date ;
        } else {
            result.innerHTML = "العنصر غير موجود في تاريخ " +date;
        }
    } else {
        show_message();
    }
    input2.value='';
}




function add_item() {
    let date = input1.value || today; 
    if (date !== "" && input2.value.toLowerCase() !== "") {
        let items = JSON.parse(localStorage.getItem(date)) || {};
        if (items[input2.value.toLowerCase()]) {
            result.innerHTML = `<span class="color">${input2.value}</span> alreay found in <span class="color">${input1.value}</span>..!`;
        } else {
            items[input2.value.toLowerCase()] = "مضاف";
            localStorage.setItem(date,JSON.stringify(items));
            result.innerHTML = `The item <span class="color">${input2.value.toLowerCase()}</span> has been added to <span class="color">${input1.value}</span>`;
        }
    } else {
        show_message();
    }
    input2.value='';
}




function remove_item() {
    let date = input1.value || today;
    if (date !== "" && input2.value !== "") {
        let items = JSON.parse(localStorage.getItem(date)) || {};
        if (items[input2.value]) {
            delete items[input2.value];
            localStorage.setItem(date, JSON.stringify(items));
            result.innerHTML = `The item <span class="color">${input2.value}</span> was deleted from the date <span class="color">${input1.value}</span>`;
        } else {
            result.innerHTML = "العنصر غير موجود في تاريخ " + date;
        }
    } else {
        show_message();
    }
    input2.value='';
}




function show_item() {
    let date = input1.value || today;
    if (date !== "") {
        let items = JSON.parse(localStorage.getItem(date)) || {};
        if (Object.keys(items).length > 0) {
            for (let key in items) {
                result.innerHTML += `<span class="show-item">${key}</span> `;
            }
        } else {
            result.innerHTML = "لا توجد عناصر في تاريخ " + date;
        }
    } else {
        show_message();
    }
}



function clear_result() {
    result.innerHTML = '';
}

function show_message() {
    result.innerHTML = 'الرجاء إدخال قيمة صحيحة';
}

ok.onclick=function(){
    result.innerHTML='result';
}


function search_item() {
    clear_result(searchResult);
    let searchValue = searchInput.value;
    let notFoundDates = [];
    if (searchValue !== "") {
        for (let i = 0; i < localStorage.length; i++) {
            let date = localStorage.key(i);
            let items = JSON.parse(localStorage.getItem(date)) || {};
            if (!items[searchValue]) {
                notFoundDates.push(date);
            }
        }
        if (notFoundDates.length > 0) {
            notFoundDates.forEach(date => {
                searchResult.innerHTML += `<span class="show-item">${date}</span> `;
            });
        } else {
            searchResult.innerHTML = "تم العثور على العنصر في جميع التواريخ";
        }
    } else {
        show_message(searchResult);
    }
}
function clear_result(element = result) {
    element.innerHTML = '';
}

ok2.onclick=function(){
    searchResult.innerHTML='result';
    searchInput.value='';
}
format.onclick=function(){
    let sure = window.confirm("Are you sure to delete all data?");
    if(sure===true){
        localStorage.clear();
    }
    else{
        preventDefault();
    }
}


