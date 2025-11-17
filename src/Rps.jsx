import { useState, useEffect } from "react";
import "./Rps.css"
import { FaBomb, FaPaperPlane } from "react-icons/fa";
import { FaScissors } from "react-icons/fa6";

function Rps() {

    const options = [ "Rock ✊", "Paper ✋", "Sciccors ✌"];

    const [playerOption, setPlayerOption] = useState("Lets Play");

    const [computerOption, setComputerOption] = useState("Lets Play")


    useEffect(() => {
        document.title = "Rock Paper Scissors"
    }, [ playerOption ])


    const pickRock = () => {
        setPlayerOption(p => p = options[0])
        setComputerOption(c => c = options[Math.floor(Math.random() * options.length)])
         getWinner()
    }

    const pickPaper = () => {
        setPlayerOption(p => p = options[1])
         setComputerOption(c => c = options[Math.floor(Math.random() * options.length)])
         getWinner()
    }

    const pickScissors = () => {
        setPlayerOption(p => p = options[2])
         setComputerOption(c => c = options[Math.floor(Math.random() * options.length)])
         getWinner()
    }

    const getWinner = () => {
        if (playerOption === options[0] && computerOption === options[2] || 
            playerOption === options[1] && computerOption === options[0] || 
            playerOption === options[2] && computerOption === options[1]) {
                return "Player 🎉You won"
            } else if (playerOption === computerOption) {
                return "Its a tie ✨"
            } else {
                return "Computer 🎃 You lost"
            }
    }

    return(
        <>
         <div className="rps-container">
            <h1 className="rps-heading">Rock Paper Scissors</h1>
            <p className="rps-words">Lets Play, first to pass three turns wins</p>
            <div className="game-area">
                <div className="computer-option"><p>{computerOption}</p></div>
                <div className="winner"><p>{getWinner()}</p></div>
                <div className="player-option"><p>{playerOption}</p></div>
            </div>
            <div className="btns">
                <button onClick={pickRock}>Rock <FaBomb className="icon" /></button>
                <button onClick={pickPaper}>Paper <FaPaperPlane className="icon" /></button>
                <button onClick={pickScissors}>Sciccors <FaScissors className="icon" /></button>
            </div>
         </div>
        </>
    )
}

export default Rps