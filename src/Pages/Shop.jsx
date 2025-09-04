import React from 'react'
import Hero from "../Components/Hero"
import MenuComponent from '../Components/MenuComponent'

const Shop = () => {
  return (
    <div>
      <Hero 
      title={"Our Shop"}
      subtitle={"Order food with home delivery or take away"}
      backgroundImage={"/bg.jpg"}
      />
      <MenuComponent/>
    </div>
  )
}

export default Shop