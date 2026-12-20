"use client"
import { Montserrat } from "next/font/google";
import { useState, useEffect, useRef } from "react";

const montserrat = Montserrat({
    weight: ["500"]
});

export default function GuessDaNumber() {
    const [number, updateNumber] = useState(null);
    const [stage, updateStage] = useState(0);
    const tries = useRef(0);
    const guessInput = useRef(null);

    useEffect(() => {
        updateNumber(Math.round(Math.random()*100));
    }, []);
    
    return (
        number != null ? <>
            <div style={{
                display: "flex",
                flexFlow: "column nowrap",
                justifyContent: "center",
                width: "fit-content",
                marginLeft: "auto",
                marginRight: "auto",
                gap: "20px"
            }}>
                <h3>Guess:</h3>
                <input type="number" min={1} max={100} style={{
                    fontSize: "2.5em",
                    width: "2.5em",
                    textAlign: "center"
                }} className={montserrat.className} ref={guessInput} />
                <button className={montserrat.className} onClick={() => updateStage(1)}>Check</button>
            </div>

            {stage == 1 ?
                <div style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100vw",
                    height: "100vh",
                    backgroundColor: "#00000080",
                    backdropFilter: "blur(10px)"
                }}>
                    <div style={{
                        backgroundColor: "white",
                        marginLeft: "auto",
                        marginRight: "auto",
                        marginTop: "30vh",
                        width: "fit-content",
                        padding: "20px",
                        borderRadius: "20px",
                        boxShadow: "0px 0px 15px 10px #ffffff20",
                        animationName: "growIn",
                        animationDuration: "1s"
                    }}>
                        {guessInput.current.value != number ?
                        <>
                            <p><b>{guessInput.current.value}</b> is {guessInput.current.value < number ? "too low." : "too high."}</p>
                            <button onClick={() => {
                                tries.current ++;
                                updateStage(0);
                            }} className={montserrat.className}>OK</button>
                        </>
                        :
                        <>
                            <h2>You guessed it!</h2>
                            <p style={{
                                marginBottom: "40px"
                            }}>It took you {tries.current + 1} tries.</p>
                            <button onClick={() => {
                                guessInput.current.value = null;
                                updateNumber(Math.round(Math.random()*100));
                                tries.current = 0;
                                updateStage(0);
                            }} className={montserrat.className}>Play Again</button>
                        </>}
                    </div>
                </div>
            : null}
        </> : null
    );
}