import React, { useState, useEffect } from 'react';
import styled from "styled-components";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import loader from '../assets/loader.gif';
import { setAvatarRoute } from '../utils/APIRoutes';
import { Buffer } from 'buffer';

export default function SetAvatar() {
  const api = `https://api.dicebear.com/7.x/bottts/svg?seed=${Math.random()}`;

  const navigate = useNavigate();

  const [avatars, setAvatars] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedAvatar, setSelectedAvatar] = useState(undefined);

  const toastOptions = {
    position: "bottom-right",
    autoClose: 8000,
    pauseOnHover: true,
    draggable: true,
    theme: "dark",
  };

  useEffect(() => {
    const fetchData = async () => {
      const data = [];
      for (let i = 0; i < 4; i++) {
        const response = await axios.get(
          `${api}/${Math.round(Math.random() * 1000)}`,
          { headers: { Accept: 'image/svg+xml' } }
        );
        const buffer = Buffer.from(response.data);
        data.push(buffer.toString("base64"));
      }
      setAvatars(data);
      setIsLoading(false);
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (!localStorage.getItem("chat-app-user")) {
      navigate("/login");
    }
  }, []);

  const setProfilePicture = async () => {
    if (selectedAvatar === undefined) {
      toast.error("Please select an avatar", toastOptions);
      return;
    }

    const user = await JSON.parse(localStorage.getItem("chat-app-user"));
    const image = avatars[selectedAvatar];

    
      const { data } = await axios.post(`${setAvatarRoute}/${user._id}`, {
        image,
      });

      if (data.isSet) {
        user.isAvatarImageSet = true;
        user.avatarImage = data.image;
        localStorage.setItem("chat-app-user", JSON.stringify(user));
        navigate("/");
      } else {
        toast.error("Error setting avatar. Try again.", toastOptions);
      }
  };

  return (
    <>
      <Container>
        {isLoading ? (
          <img src={loader} alt="Loading..." className="loader" />
        ) : (
          <>
            <div className='title-container'>
              <h1>Pick an Avatar 🤪 as your profile picture</h1>
            </div>
            <div className='avatars'>
              {avatars.map((avatar, index) => (
                <div
                  key={index}
                  className={`avatar ${selectedAvatar === index ? "selected" : ""}`}
                >
                  <img
                    src={`data:image/svg+xml;base64,${avatar}`}
                    alt="avatar"
                    onClick={() => setSelectedAvatar(index)}
                  />
                </div>
              ))}
            </div>
            <button onClick={setProfilePicture} className="submit-btn">
              Set a crazy Profile Picture
            <span role="img" aria-label="crazy">🤪</span>
            </button>
          </>
        )}
      </Container>
      <ToastContainer />
    </>
  );
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  background-color: #131324;
  height: 100vh;
  width: 100vw;
  justify-content: center;

  .loader {
    height: 500px;
  }

  .title-container h1 {
    color: white;
    text-transform: capitalize;
    font-size: 2rem;
    text-align: center;
    margin-bottom: 2rem;
    font-weight: 600;
    letter-spacing: 1px;
    padding: 0 2rem;
  }

  .avatars {
    display: flex;
    gap: 2rem;

    .avatar {
      border: 0.4rem solid transparent;
      padding: 0.4rem;
      border-radius: 5rem;
      display: flex;
      justify-content: center;
      align-items: center;
      transition: 0.5s ease-in-out;
      cursor: pointer;
      background-color: #131324;
      box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
      &:hover {
        border-color: #4e0eff;
      }
      &:hover img{
        height: 8rem;
        transition: 0.3s ease-in-out;

      }

      img {
        height: 6rem;
         border-radius: 50%;
        transition: 0.3s ease-in-out;
      }
    }

    .selected {
      border-color: #4e0eff;
    }
  }

  .submit-btn {
    background-color: #4e0eff;
    color: white;
    padding: 1rem 2rem;
    border: none;
    font-weight: bold;
    cursor: pointer;
    border-radius: 0.4rem;
    transition: 0.3s ease-in-out;

    &:hover {
      background-color: #997af0;
    }
  }
`;
