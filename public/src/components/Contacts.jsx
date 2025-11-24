import React,{useState,useEffect} from 'react'
import styled from 'styled-components'
import logo from '../assets/logo.svg'

export default function Contacts({contacts, currentUser, changeChat}) {
    const [currentUserName, setCurrentUserName] = useState(undefined)
    const [currentUserImage, setCurrentUserImage] = useState(undefined)
    const [currentSelected, setCurrentSelected] = useState(undefined)
    useEffect(() => {
      if (currentUser) {
        setCurrentUserName(currentUser.username);
        setCurrentUserImage(currentUser.avatarImage);
      }
    }, [currentUser]);

    const changeCurrentChat = (index, contact) => {
        setCurrentSelected(index);
        changeChat(contact);
    }
  return (
    currentUserImage && currentUserName && (
        <Container>
            <div className="brand">
                <img src={logo} alt="logo" />
                <h3>Chatme</h3>
            </div>
            <div className="contacts">
                {
                    contacts.map((contact, index)=>{
                        return (
                            <div key={index} onClick={()=>changeCurrentChat(index, contact)} className={`contact ${index === currentSelected ? "selected":""}`  
                            }>
                                <div className="avatar">
                                    <img src={`data:image/svg+xml;base64,${contact.avatarImage}`} alt="avatar" />
                                </div>
                                <div className="username">
                                    <h3>{contact.username}</h3>
                                </div>
                            </div>
                        )
                    })
                }  
            </div>
            <div className="current-user">
                <div className="avatar">
                    <img src={`data:image/svg+xml;base64,${currentUserImage}`} alt="avatar" />
                </div>
                <div className="username">
                    <h2>{currentUserName}</h2>
                </div>
                </div>
        </Container>
    )
  )
}


const Container = styled.div`
  display: grid;
  grid-template-rows: 10% 75% 15%;
  background-color: #080420;
  overflow: hidden;

  .brand {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;

    img {
      height: 2rem;
    }

    h3 {
      color: white;
      text-transform: uppercase;
    }
  }

  .contacts {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.8rem;
    overflow-y: auto;
    padding: 0.5rem;

    &::-webkit-scrollbar {
      width: 0.3rem;
    }

    &::-webkit-scrollbar-thumb {
      background-color: #ffffff39;
      border-radius: 0.2rem;
    }
  }

  .contact {
    background-color: #ffffff39;
    min-height: 5rem;
    width: 90%;
    cursor: pointer;
    border-radius: 0.2rem;
    padding: 0.4rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    transition: 0.5s ease-in-out;

    .avatar img {
      height: 3rem;
    }

    .username h3 {
      color: white;
    }
  }

  .contact.selected {
    background-color: #9a86f3;
  }

  .current-user {
    background-color: #0d0d30;
    display: flex;
    align-items: center;
    gap: 1rem;
    justify-content: center;
    padding: 1rem;

    .avatar img {
      height: 4rem;
      max-inline-size: 100%;
    }

    .username h2 {
      color: white;
    }
  }
`;
