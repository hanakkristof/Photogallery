import React from 'react'

export const Header = ({current, total}) => {
  return (
    <div style={{width:"100%", margin:"20px", gap:"1px"}} className=' d-flex flex-column justify-content-center align-items-center'>
      <h2 style={{fontWeight:"bold"}}>Fotógaléria</h2>
      <p style={{color:"grey"}}>Kép {current}/{total}</p>
      <p style={{color:"grey",}}>Lapozz a képek között a gombokkal  </p>
    </div>
  )
}


