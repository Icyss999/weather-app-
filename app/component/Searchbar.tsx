"use client"
import React,{useState} from 'react'

function Searchbar({doSearch,city,cityName}) {

  return (
    <div>
      <input 
      value={cityName}
      onChange={(x)=>city(x.target.value)}
      placeholder="Type to Search...."/>
      <button onClick={doSearch}>Search</button>
    </div>
  )
}

export default Searchbar; 
