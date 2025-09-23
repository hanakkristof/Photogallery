import React from 'react'
import { FaChevronCircleLeft } from "react-icons/fa";
import { FaChevronCircleRight } from "react-icons/fa";


export const Controls = ({ setCurrentIndex, total}) => {
    const increment =()=>{
        setCurrentIndex(prev => prev == total-1 ? 0 : prev+1)
    }
    const decrement =()=>{
        setCurrentIndex(prev => prev == 0? total-1 : prev-1)
    }


    return (
        <div>
            <div   className='gombBal' style={{ position: "absolute", top:"50%", left:0}}>
                <FaChevronCircleLeft id='balgomb' onClick={decrement} style={{margin:"5px", width: "50px", height: "50px" }} />
            </div>
            <div className='gombJobb' style={{position: "absolute", top:"50%", right:0 }}>
                <FaChevronCircleRight id='jobbgomb' onClick={increment} style={{margin:"5px", width: "50px", height: "50px" }} />
            </div>
        </div>
    )
}


