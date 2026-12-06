const URL = "https://catfact.ninja/fact";

// const getFacts = (async () => {
//     const response = await fetch(URL);
//     const data = await response.json();
//     console.log(data)

//     document.getElementById("fact").textContent = data.fact;
// })();

(function getFacts(){
    fetch(URL)
    .then((response)=>{
        return response.json()
    })
    .then((data)=>{
        document.getElementById("fact").textContent = data.fact;
    })
})()