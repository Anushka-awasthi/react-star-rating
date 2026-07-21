import React, { useState } from 'react'

const Rating = ({ totalStars }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);


  // console.log(rating)


  let arr = new Array(totalStars).fill(0)
  return (
    <div className='container'>
      {
        arr.map((curValue, index) => {
          return (
            <span
              className={hover == 0 && index < rating || index < hover ? "colored" : "unColor"}
              onClick={() => setRating(index + 1)}
              onMouseEnter={() => setHover(index + 1)}
              onMouseLeave={() => setHover(0)}
              key={index}>&#9733;</span>
          )
        })
      }
    </div>
  )
}

export default Rating