"use client"
import { useState, useEffect, useRef } from "react";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
    weight: ["400", "500", "600"]
});

function shuffleArray(array) {
    const arrRemaining = array.slice();
    const shuffledArray = [];

    for (let i in array) {
        let index = Math.floor(Math.random() * arrRemaining.length);
        shuffledArray.push(arrRemaining[index]);
        arrRemaining.splice(index, 1);
    }

    return shuffledArray;
}

function makePairs(array) {
    let workingArray = array.slice();

    for (let i of array) {
        workingArray.push(i);
    }

    return workingArray;
}

export default function MemoryMania() {
    const baseItems = [1, 2, 3, 4, 5];
    const [items, updateItems] = useState(null);
    const [flipped, updateFlipped] = useState(null);
    const [turnState, updateTurnState] = useState(0);
    const [gameState, updateGameState] = useState(0);
    const [workingCard, updateWorkingCard] = useState(null);
    const numTurns = useRef(0);

    useEffect(() => {
        let tempItems = shuffleArray(makePairs(baseItems));
        updateItems(tempItems);
        updateFlipped(new Array(tempItems.length).fill(false));
    }, [])

    function Card({ value, index }) {
        return (
            <div style={{
                boxShadow: "0px 0px 10px 5px #00008020",
                border: "1px solid navy",
                width: "fit-content",
                borderRadius: "10px",
                padding: "30px",
                margin: "20px",
                boxSizing: "border-box",
                width: "200px",
                height: "fit-content",
                opacity: flipped[index] == 2 ? 0 : "100%"
            }} onClick={() => {
                let tempFlipped = flipped.slice();
                if (flipped[index] == 0 && turnState < 2) {
                    tempFlipped[index] = true;
                    updateFlipped(tempFlipped);
                    if (turnState == 0) {
                        updateWorkingCard([[value, index]]);
                        updateTurnState(1);
                    } else if (turnState == 1) {
                        updateWorkingCard([workingCard[0], [value, index]]);
                        updateTurnState(2);
                    }
                }
            }} className="standardHover">
                <h3 style={{
                    fontSize: "3em",
                    margin: 0,
                    opacity: flipped[index] ? "100%" : 0
                }}>{value}</h3>
            </div>
        );
    }

    return (
        (items && flipped) ?
        (gameState == 0 ?
        <>
            <button style={{
                opacity: turnState == 2 ? "100%" : 0
            }} onClick={() => {
                if (turnState == 2) {
                    numTurns.current ++;

                    let tempFlipped = flipped.slice();
                    if (workingCard[0][0] == workingCard[1][0]) {
                        tempFlipped[workingCard[0][1]] = 2;
                        tempFlipped[workingCard[1][1]] = 2;
                    } else {
                        tempFlipped[workingCard[0][1]] = 0;
                        tempFlipped[workingCard[1][1]] = 0;
                    }
                    updateFlipped(tempFlipped);
                    
                    updateTurnState(0);
                    if (!(tempFlipped.includes(0))) {
                        updateGameState(1);
                    }
                }
            }} className={montserrat.className}>✔ Done</button>
            <div style={{
                display: "flex",
                flexFlow: "row wrap",
                marginLeft: "auto",
                marginRight: "auto",
                width: "80%",
                justifyContent: "center"
            }}>
                {items.map((i, n) => <Card value={i} key={n} index={n} />)}
            </div>
        </>
        :
        <>
            <p>You did it in <b>{numTurns.current}</b> turns!</p>
            <button className={montserrat.className} onClick={() => {
                let tempItems = shuffleArray(makePairs(baseItems));
                updateItems(tempItems);
                updateFlipped(new Array(tempItems.length).fill(false));
                updateWorkingCard(null);
                numTurns.current = 0;
                updateGameState(0);
            }}>Play Again</button>
        </>
     ) : null
    );
}