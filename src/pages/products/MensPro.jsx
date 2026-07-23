import axios from 'axios'
import React, { useEffect, useState } from 'react'
import "../../styles/MensPro.css"
import { useDispatch } from 'react-redux'
import { AddToCart } from '../../redux/CartSlice'
const MensPro = () => {


  // let array = [1,2,3,4,5,6,7,8,9,0]


  let dispatch = useDispatch();

  let [data, setdata] = useState([])
  let url = "https://five2-53-ecom-backend.onrender.com/products"


  console.log(data)

  let getdata = () => {
    axios.get(url).then((res) => {
      setdata(res.data)
    }).catch(() => {
      alert("network error")
    })

  }


  const AddToCartdata = (P) => {

    dispatch(AddToCart(P))
  }







  useEffect(() => {
    getdata()
  }, [])

  return (
    < div className="mens-Pro-container">



      {data.map((X) => {
        return (
          <div className="mens-Pro-card">
            <img src={X.image} alt="" width={"100%"} height={"200px"} />
            <div class="product-info">
              <h2 class="product-name">Men Solid Cotton T-Shirt</h2>

              <p class="brand">Roadster</p>

              <div class="price-section">
                <span class="price">₹799</span>
                <span class="original-price">₹1499</span>
                <span class="discount">47% OFF</span>
              </div>

              <div class="rating">
                ⭐ 4.4
              </div>

              <p class="description">
                Men Solid Round Neck Pure Cotton T-Shirt
              </p>

              <div class="sizes">
                <span>S</span>
                <span>M</span>
                <span>L</span>
                <span>XL</span>
                <span>XXL</span>
              </div>


              <button class="add-to-cart" onClick={()=>{ AddToCartdata(X)}}>Add to Cart</button>
            </div>
          </div>
        )
      })}





    </div>
  )
}

export default MensPro
