import React from 'react'
import { FaChevronCircleLeft } from "react-icons/fa";
import { FaChevronCircleRight } from "react-icons/fa";

export const Controls = () => {
    return (
        <div>
            <div style={{position: "absolute", top:"50%", left:0, border:"1px green solid" }}>
                <FaChevronCircleLeft style={{ width: "50px", height: "50px" }} />
            </div>
            <div style={{position: "absolute", top:"50%", right:0 }}>
                <FaChevronCircleRight style={{ width: "50px", height: "50px" }} />
            </div>
        </div>
    )
}

