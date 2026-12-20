"use client"
import { useState, useEffect, useRef } from "react";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
    weight: ["500"]
});

function generateSequence(options, length) {
    const sequence = [];

    for (let i = 0; i < length; i++) {
        let item = options[Math.floor(Math.random()*options.length)];
        while (item == sequence[i - 1]) {
            item = options[Math.floor(Math.random()*options.length)];
        }
        sequence.push(item);
    }

    return sequence;
}

export default function ColorSequences() {
    const [round, updateRound] = useState(1);
    const [stage, updateStage] = useState(0);

    const colors = ["#A80F4E", "#CF6C02", "#2D8D1C", "#046BF2", "#A304F2"];
    const [sequence, updateSequence] = useState(null);

    const [currentColor, updateCurrentColor] = useState(0);

    const [draft, updateDraft] = useState([]);

    const editing = useRef(true);

    function updateColor(sortaCurrentColor) {
        if (sortaCurrentColor < (sequence.length - 1)) {
            updateCurrentColor(sortaCurrentColor + 1);
            setTimeout(() => updateColor(sortaCurrentColor + 1), 1000);
        } else {
            updateStage(2);
        }
    }

    useEffect(() => {
        if (stage == 1) {
            setTimeout(() => updateColor(currentColor), 1000);
        }
    }, [stage]);
    
    return (
        <>
            {stage < 3 ? <h3>Round {round}</h3> : <h3>Game Over!</h3>}
            {stage == 0 ?
                <button className={montserrat.className} onClick={() => {
                    updateSequence(generateSequence(colors, 3));
                    updateStage(1);
                }}>Start</button>
            : (stage == 1 ?
                <>
                    {<div style={{
                        backgroundColor: sequence[currentColor],
                        width: "200px",
                        height: "200px",
                        marginLeft: "auto",
                        marginRight: "auto",
                        marginTop: "40px"
                    }}></div>}
                </>
            : (stage == 2 ?
                <>
                    <p>Recreate the sequence!</p>
                    <div style={{
                        border: "1px solid navy",
                        padding: "20px",
                        display: "flex",
                        flexFlow: "row wrap",
                        width: "fit-content",
                        maxWidth: "80vw",
                        marginLeft: "auto",
                        marginRight: "auto",
                        minHeight: "70px"
                    }}>
                        {draft.map((i, n) => <div style={{
                            backgroundColor: i,
                            width: "50px",
                            height: "50px",
                            margin: "10px"
                        }} key={n}></div>)}
                    </div>
                    <div style={{
                        display: "flex",
                        flexFlow: "row wrap",
                        justifyContent: "center",
                        marginLeft: "auto",
                        marginRight: "auto"
                    }}>
                        {colors.map((i, n) => <button style={{
                            width: "100px",
                            height: "100px",
                            backgroundColor: i,
                            margin: "20px",
                            border: "none"
                        }} key={n} onClick={() => {
                            if (editing.current) {
                                let shallowDraft = draft.slice();
                                updateDraft([...draft, i]);
                                if (shallowDraft.length == (sequence.length - 1)) {
                                    editing.current = false;
                                    setTimeout(() => {
                                        editing.current = true;
                                        updateCurrentColor(0);
                                        updateSequence(generateSequence(colors, round + 3));
                                        updateDraft([]);
                                        
                                        if (JSON.stringify([...shallowDraft, i]) == JSON.stringify(sequence)) {
                                            updateStage(1);
                                            updateRound(round + 1);
                                        } else {
                                            updateStage(3);
                                        }
                                    }, 1000);
                                }
                            }
                        }}></button>)}
                    </div>
                </>
            :
                <>
                    <p>You made it through {round - 1} round(s).</p>
                    <button onClick={() => {
                        updateRound(1);
                        updateStage(0);
                    }} className={montserrat.className}>Play Again</button>
                </>
            ))}
        </>
    );
}