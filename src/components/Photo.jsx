import React from 'react'
import { motion } from "motion/react"

export const Photo = ({imageUrl, imageId}) => {
  return (
    <motion.div initial={{opacity:0, scale:0.5}}
        animate={{x:[50,150,0], opacity:1, scale:1}}
        transition={{duration:2, delay:1}} className='d-flex' style={{imageResolution:"1/1", maxHeight:"600px", maxWidth:"500px", padding:"2rem"}}>
      <img key={{imageId}} src={imageUrl} alt="" className='img-fluid' style={{maxHeight:"100%"}} />
    </motion.div>
  )
}

