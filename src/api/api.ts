import axios from "axios";

const APIKEY ="989eb94d3b975318625d6fe1b1fa3ca7"
const client = axios.create ({
    baseURL: "https://api.openweathermap.org/data/2.5"
    
})

export async function getCurrentweather({lat,lon}:{lat:string,lon:string}){
  
  const {data} = await client(`/weather/?lat=${lat}&lon=${lon}&appid=${APIKEY}`)
  console.log(data);

  return data;

}