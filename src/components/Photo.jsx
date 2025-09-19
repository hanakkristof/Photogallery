import React from 'react'

export const Photo = ({imageUrl, imageId}) => {
  return (
    <div className='d-flex' style={{imageResolution:"1/1", maxHeight:"600px", maxWidth:"500px", padding:"2rem", border:"red 1px solid", position:"relative"}}>
      <img key={{imageId}} src={imageUrl} alt="" className='img-fluid' style={{maxHeight:"100%"}} />
    </div>
  )
}

