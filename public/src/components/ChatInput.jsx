import React, { useState } from "react";
import styled from "styled-components";
import Picker from "emoji-picker-react";
import { IoMdSend } from "react-icons/io";
import { BsEmojiSmileFill } from "react-icons/bs";

export default function ChatInput({ handleSendMsg }) {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [Msg, setMsg] = useState("");

  const handleEmojiPickerHideShow = () => {
    setShowEmojiPicker(!showEmojiPicker);
  };

  const handleEmojiClick = (emojiData) => {
    setMsg((prev) => prev + emojiData.emoji);
  };
  const sendChat = (event) => {
    event.preventDefault();
    if (Msg.length > 0) {
      handleSendMsg(Msg);
      console.log("Message sent:", Msg);
      setMsg("");
    }
  };
  return (
    <Container>
      <div className="button-container">
        <div className="emoji">
          <div className="emoji-wrapper" onClick={handleEmojiPickerHideShow}>
            <BsEmojiSmileFill />
            <span>Emoji</span>
          </div>
          {showEmojiPicker && (
            <div className="emoji-picker-container">
              <Picker onEmojiClick={handleEmojiClick} />
            </div>
          )}
        </div>
      </div>

      <form className="input-container" onSubmit={(e) => sendChat(e)}>
        <input
          type="text"
          placeholder="Type your message here..."
          value={Msg}
          onChange={(e) => setMsg(e.target.value)}
        />
        <button type="submit" className="submit">
          <IoMdSend />
        </button>
      </form>
    </Container>
  );
}
const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.2rem 2rem;
  background-color: #080420;
  border-top: 0.1rem solid #9186f3;
  border-radius: 2rem;
  position: relative;

  .button-container {
    display: flex;
    gap: 1rem;
    align-items: center;
    justify-content: center;
    width: 10%;
    min-width: 50px; /* Ensures button is not too small */

    .emoji {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      background-color: transparent;
      border: none;

      .emoji-wrapper {
        display: flex;
        flex-direction: column;
        align-items: center;
        cursor: pointer;

        svg {
          font-size: 1.8rem;
          color: yellow;
          transition: color 0.3s ease-in-out;
          &:hover {
            color: #9a86f3;
          }
        }


        span {
          color: white;
          font-size: 0.75rem;
          margin-top: 0.2rem;
          text-align: center;
          transition: color 0.3s ease-in-out;
          &:hover {
            color: #9a86f3;
          }
        }
      }
      .emoji-picker-container {
        position: absolute;
        bottom: 3rem; /* This shows picker above emoji button */
        left: 0;
        z-index: 100;

        .emoji-picker-react {
          background-color: #080420;
          box-shadow: 0 5px 20px #9a86f3;
          border-color: #9186f3;
          border-radius: 1rem;
        }
      }
    }
  }

  .input-container {
    width: 100%;
    display: flex;
    gap: 1rem;

    input {
      width: 100%;
      background-color: transparent;
      color: #fff;
      border: none;
      padding-left: 1rem;
      font-size: 1.2rem;

      &::selection {
        background-color: #9186f3;
      }

      &:focus {
        outline: none;
      }
    }

    button {
      padding: 0.3rem 2rem;
      border-radius: 2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #9a86f3;
      border: none;
      cursor: pointer;
      transition: background-color 0.3s ease-in-out;
      box-shadow: 0 1px 8px #9186f3;
      border: 0.1rem solid #9186f3;

      svg {

        font-size: 2rem;
        color: #fff;
        transition: color 0.3s ease-in-out;
        &:hover {
          color: #000;
        }
        
      }

      &:hover {
        background-color: #7a5ef1;
      }
    }
  }
`;
