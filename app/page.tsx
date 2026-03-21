"use client"
import Image from "next/image";
import './globals.css'
import { error } from "console";
import React,{useEffect, useState} from 'react'
import {Card, CardDescription, CardTitle} from "@/components/ui/card"
import {Button} from "@/components/ui/button"
import {InputGroup, InputGroupInput, } from "@/components/ui/input-group"
import { Hanuman } from "next/font/google";
import { Sidebar, SidebarProvider, SidebarHeader, SidebarContent, SidebarGroup, SidebarFooter } from "@/components/ui/sidebar";

export default function Home() {
  const [Temp,setTemp]= useState(null)
  const [humidity,setHumidity]= useState(null)
  const [City,setCity]= useState("")
  const [Weather, setWeather] = useState("")
  const [WeatherData, setWeatherData] = useState("")
  const [Name,SetName] = useState("")
  const [Search, IsSearching] = useState(false)
  const defaultCity = ["Phnom Penh", "Tokyo", "Beijing"]
  const [defCity,setdefCity] = useState([])
  const result=[]

  useEffect(()=>{
    const fetchData =  async ()=>{
      const result = []
      for(const city1 of defaultCity){
        try{
          const defres = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city1}&appid=${process.env.NEXT_PUBLIC_API_KEY}`)
          if (!defres.ok) throw new Error("Data cannot be fetched!!!")
          const defdata = await defres.json()
          result.push(defdata)
        }
        catch(err){
          console.error(err)
        }
        
      }
      setdefCity(result)

    };
    fetchData()
  },[])
  
// Data that will display whe users search for it 
  const getData = async ()=>{
    IsSearching(true)
    try{
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${City}&appid=${process.env.NEXT_PUBLIC_API_KEY}`)
      if(!res.ok) throw new Error("Data cannot be fetched")
      const data= await res.json()
        setTemp(Math.round(data.main.temp)-273 + " °C")
        setHumidity(data.main.humidity)
        SetName(data.name)
        setWeather(data.weather[0].description)
        setWeatherData(data)
      console.log(data)
    }
    catch(err){
      console.error(err)
    }
    finally{
      IsSearching(false)
    }
  }

   

  
  
  


  return (
    <div className="flex flex-col gap-[30px]">
      {/*This is the header of the website*/}
      <header className="bg-[#4f0000] h-[100px] rounded-b-[16px] flex items-center">
          <p className="font-bold ml-[20px] text-white">Icyss Weather App</p>
          
          <InputGroupInput 
          className="bg-[white] rounded-[16px] ml-[40px]  h-[40px]"
          placeholder="Search for city.."
          value={City}
          onChange={(e)=>{setCity(e.target.value)}} />
          
          <Button 
          className="w-[120px] h-[50px] font-bold mr-[150px] ml-[60px]" 
          onClick={getData} > {(Search)? "Searching...":"Search"} </Button>
      </header>
      
      <div className="flex flex-col gap-[50px]">
        <p className="ml-auto mr-auto"> What's the weather today?... </p>
        <div className="flex gap-[50px]">
         
          

          {/*This shows the top 3 cities' weather */}
          <div className="flex flex-col gap-[50px] ml-[35%]">
            {defCity.map((city2)=> 
              <Card key={city2.name} className="w-[500px] h-[200px] ">
                <p className="text-center font-bold text-4xl">{city2.name}</p>
                <p className="text-center font-semibold text-2xl"> Description: {city2.weather[0].description}</p>
 
              </Card>
            )
            }
          </div>

          {/*This shows the search result*/}
          {WeatherData && (<Card className="w-[300px] h-[500px] ">
            <CardTitle className="flex flex-col gap-[25px]">
              <p className="text-center text-4xl font-bold">{Name}</p>
              <p className="text-center text-5xl"> {Temp}</p>
              <p className="text-center text-2xl"> Humidity: {humidity}</p>
              <p className="text-center text-2xl"> Weather: {Weather}</p>
            </CardTitle>
          </Card>) }


        </div>
        

      </div>
    </div>

  )

    
}

