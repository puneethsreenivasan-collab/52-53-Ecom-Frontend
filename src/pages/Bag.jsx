import React from 'react'
import "../styles/bag.css"
import { useSelector } from 'react-redux'
const Bag = () => {

  let cartitems = useSelector((state) => state.cart.cartItems)

  return (
    <div>

      {
        cartitems.map((item) => {
          return (
            <div className="bag-card">
              <h1>{item.name}</h1>
            </div>
          )
        })
      }
    </div>
  )
}

export default Bag