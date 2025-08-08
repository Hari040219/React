import React from 'react'

const Header = (props) => {
  return (
    <div>
        <img src={props.profilePhoto} alt="" />
        <h1>{props.name} </h1>
        <h1>{props.profession}</h1>
         <h1>{props.age},{props.city} </h1>
         <button>Add here</button>
    </div>
  )
}

export default Header