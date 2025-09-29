const btn = document.querySelector("#fetchButton")
const webpage = "https://randomuser.me/api/";
const dataDiv = document.querySelector("#dataDiv"); 
//fetch("https://randomuser.me/api/")

btn.addEventListener("click", async () => {
    await fetchdatafromurl(webpage) 
})


async function fetchdatafromurl(url) {
    try{
        const response = await fetch(url);
        const result = await response.json();
        showData (result.results);
        //console.log(result);
        
    }
     catch(error){}
 
}

function showData (arr) {
    dataDiv.innerHTML = " ";

    const parent = document.createElement("div");
    const image   = document.createElement("img");
    const email   = document.createElement("div");
    const name   = document.createElement("div");
    
    parent.classList.add("parent");

image.src = arr[0].picture.large;
name.innerText = arr[0].name.first + " " + arr[0].name.last;
email.innerText = arr[0].email;

parent.append (image, name, email);
dataDiv.append(parent); 
}






