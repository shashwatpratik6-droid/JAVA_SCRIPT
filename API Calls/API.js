const URL = "https://catfact.ninja/fact";

const getFacts = async ()=>{
    console.log("Getting Data...")
    let response = await fetch(URL);
    console.log(response)
    let data = await response.json
    console.log(data)
}