"use client"
import Image from "next/image";
import './globals.css'
import Searchbar from "./component/Searchbar";
import { error } from "console";
import React,{useState} from 'react'

export default function Home() {
  const [temp,setTemp]= useState(null)
  const [humidity,setHumidity]= useState(null)
  const [cityName,city]= useState("")
  const [weathDesc, setWeathDesc]= useState("")
  const key= process.env.NEXT_PUBLIC_API_KEY
  function apiCall1(){
    let info1= fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${key}`)
    .then(response=> response.json())
    .then(data=>{
      setTemp(Math.round((data.main.temp)-273) + " °C") 
      setHumidity(data.main.humidity + " %") 
      setWeathDesc(data.weather[0].description)
      console.log(weathDesc)
      console.log(temp)
      console.log(humidity)
      console.log(data)
    })

   

  };
  
  


  return (
    <header>
      <p className="text-4xl font-bold"> 
        Icyss Weather App
      </p>
    </header>
  )

    
}

