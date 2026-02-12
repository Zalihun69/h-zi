function letrehoz() {
   
    const kontener = document.getElementById("DIV_generalt_lista");
    kontener.innerHTML = ""; 

    
    const ol = document.createElement("ol");

    
    const elemekSzama = document.getElementById("elemek_szam").value;

    
    for (let i = 1; i <= elemekSzama; i++) {
        const li = document.createElement("li");
        li.innerText = i + "."; 
        ol.appendChild(li);
    }

    
    kontener.appendChild(ol);
}

function szinez() {
   
    szinekTorles();

    
    const n = document.getElementById("nth_n").value;
    const first = document.getElementById("nth_first").value;
    const szin = document.getElementById("szinek_listaja").value;

   
    const szelektor = `li:nth-child(${n}n+${first})`;

    
    const kijeloltElemek = document.querySelectorAll(szelektor);

  
    kijeloltElemek.forEach(li => {
        li.style.backgroundColor = szin;
    });
}

function szelektorParamterValtozas(kuldo, mi_valtozott) {
    document.getElementById(mi_valtozott).innerHTML = kuldo.value;
}

function szinekTorles() {
    let osszes_li_elem = document.getElementsByTagName("li");

    for (let index = 0; index < osszes_li_elem.length; index++) {
        osszes_li_elem[index].style.backgroundColor = "";
    }
}