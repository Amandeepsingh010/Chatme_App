import React , { useState , useEffect, useRef } from 'react';
import styled from 'styled-components';
import { v4 as uuidv4 } from 'uuid';
import Logout from './Logout';
import ChatInput from './ChatInput';
import { getAllMessagesRoute } from '../utils/APIRoutes';
import axios from 'axios';

import { sendMessageRoute } from '../utils/APIRoutes';

export default function ChatContainer({ currentChat , currentUser , socket }) {

    const [messages, setMessages] = useState([]);
    const [arrivalMessage, setArrivalMessage] = useState(null);
    const scrollRef = useRef();
    useEffect(() => {
         if (!currentChat || !currentUser) return;
        const fetchMessages = async () => {
            const response = await axios.post(getAllMessagesRoute, {
                from: currentUser._id,
                to: currentChat._id,
            });
            setMessages(response.data);
        }
        fetchMessages();
    }, [currentChat, currentUser]);

    const handleSendMsg = async (msg) => {
       await axios.post(sendMessageRoute, {
            from: currentUser._id,
            to: currentChat._id,
            message: msg,
        });
        socket.current.emit("send-msg", {
            to: currentChat._id,
            from: currentUser._id,
            message: msg,
        });
        const msgs = [...messages];
        msgs.push({ fromSelf: true, message: msg });
        setMessages(msgs);
    }

    useEffect(() => {
        if (socket.current) {
            socket.current.on("msg-receive", (msg) => {
                setArrivalMessage({ fromSelf: false, message: msg });
            });
        }
    })

    useEffect(() => {
        arrivalMessage && setMessages((prev) => [...prev, arrivalMessage]);
    }, [arrivalMessage]);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: "smooth" });
    },[])

    if (!currentChat) return null;
  return (
    <>
    {currentChat && (
    <Container>
        <div className="chat-header">
            <div className="user-details">
                <div className="avatar">
                    <img src={`data:image/svg+xml;base64,${currentChat.avatarImage}`} 
                    alt="avatar"
                     />
                </div> 
                <div className="username">
                    <h3>{currentChat.username}</h3>
                </div>
            </div>
            <Logout />
        </div>
        <div className="chat-messages">
            {
                messages.map((message) => {
                    return (
                        <div ref={scrollRef} key={uuidv4()}>
                            <div className={`message ${message.fromSelf ? "sended":"received"}`}>
                                <div className="content">
                                    <p>
                                        {message.message}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )
                })
            }
        </div>
        <ChatInput handleSendMsg = {handleSendMsg} />
            
           
    </Container>
    )
}
  </>
)
}


const Container = styled.div`
padding-top: 1rem;
display: grid;
gap: 0.1rem;
grid-template-rows: 10% 78% 12%;
overflow: hidden;
background-color: black;
@media screen and (min-width: 720px) and (max-width: 1080px) {
    grid-template-rows: 15% 70% 15%;
}
.chat-header {
    display: flex;
    align-items: center;
    padding: 0 2rem;
    background-color: black;
    justify-content: space-between;
    .user-details {
        display: flex;
        align-items: center;
        gap: 1rem;
        .avatar {
            img {
                height: 3rem;
                background-color: white;
                border-radius: 50%;
            }
        }
        .username {
            h3 {
                color: white;
                text-transform: uppercase;
            }
        }
    }
}
    .chat-messages {
        padding: 1rem 2rem;
        background-color: #F5F5DC; 
        overflow: auto;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        &::-webkit-scrollbar {
            width: 0.2rem;
            &-thumb {
                background-color: darkgrey;
                border-radius: 1rem;
            }
        }
        .message {
            display: flex;
            align-items: center;
            .content {
                max-width: 40%;
                overflow-wrap: break-word;
                padding: 1rem;
                border-radius: 1rem;
                color: white;
                font-size: 1.1rem;
            }
        }
        .sended {
            justify-content: flex-end;
            .content {
                background-color: #4f04ff21;
                border: 1px solid grey;
                color: black;
            }
        }
        .received {
            justify-content: flex-start;   
            .content {
                background-color:rgba(214, 208, 220, 0.13);
                color: black;
                border: 1px solid grey;
            }
        }

    }
    @media screen and (min-width: 720px) and (max-width: 1080px) {
        .chat-messages {
            padding: 1rem 1rem; 
            .message {
                .content {
                    max-width: 70%;
                }
            }
        }
    }
`;