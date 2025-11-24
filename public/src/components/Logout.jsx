import React from 'react'
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
// import axios from 'axios'
import { BiPowerOff } from 'react-icons/bi';
export default function Logout() {
    const navigate = useNavigate()
    const handleClick = async () => {
        localStorage.clear()
        navigate('/login')
    }
  return (
    <Button onClick={handleClick}>
      <BiPowerOff/>
    </Button>
  )
}
const Button = styled.div`
display: flex;
align-items: center;
justify-content: center;
padding: 0.5rem;
border-radius: 0.5rem;
background-color: black;
color: white;
border: 2px solid white;
cursor: pointer;
&:hover {
    background-color: #9a86f3;
    color: white;
    border: 2px solid #9186f3;
}
    svg {
    font-size: 1.5rem;
}
    &:active {
    transform: scale(0.95);
}
    transition: all 0.3s ease-in-out;
}
`;