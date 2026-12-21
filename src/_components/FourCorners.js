"use client"
import { useState, useEffect, useRef } from "react";
import { Montserrat } from "next/font/google";
import { jsx } from "react/jsx-runtime";

const montserrat = Montserrat({
    weight: ["500"]
});

export default function FourCorners() {
    const [round, updateRound] = useState(1);
    const [stage, updateStage] = useState(0);
    const [selectedSquare, selectSquare] = useState(null);
    const [dangerSquare, updateDangerSquare] = useState(null);
    const [displayDanger, updateDisplayDanger] = useState(null);
    const currentDangerRun = useRef(1);
    const numRuns = useRef(null);

    function runDangerSquare(paramDisplayDangerSquare, numRunsParam, currDangerRun, paramDangerSquare) {
        currentDangerRun.current = currDangerRun;
        updateDisplayDanger((paramDisplayDangerSquare + 1) % 4);
        if (currDangerRun < numRunsParam) {
            setTimeout(() => runDangerSquare((paramDisplayDangerSquare + 1) % 4, numRunsParam, currDangerRun + 1, paramDangerSquare), 500);
        } else {
            if (paramDangerSquare == selectedSquare) {
                setTimeout(() => updateStage(3), 1000);
            } else {
                setTimeout(() => updateStage(2), 1000);
                setTimeout(() => {
                    updateStage(0);
                    updateRound(round + 1);
                    updateDangerSquare(null);
                    updateDisplayDanger(null);
                    selectSquare(null);
                    currentDangerRun.current = 1;
                }, 2000);
            }
        }
    }

    useEffect(() => {
        if (stage == 1) {
            numRuns.current = Math.ceil((Math.random()*15)+0.0001);
            
            updateDangerSquare(numRuns.current % 4);
            runDangerSquare(0, numRuns.current, currentDangerRun.current, numRuns.current % 4);
        }
    }, [stage]);

    function Corner({ id }) {
        return (
            <div style={{
                width: "50%",
                height: "50%",
                border: "1px solid black",
                boxSizing: "border-box",
                backgroundColor: displayDanger == id ? "#BC6767" : (selectedSquare == id && stage == 0 ? "aliceblue" : "white"),
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                animationName: currentDangerRun.current == numRuns.current && dangerSquare == id ? "pulse" : "none",
                animationIterationCount: "infinite",
                animationDuration: "1s"
            }} className={stage == 0 ? "standardHover" : null} onClick={() => {
                if (stage == 0) {
                    selectSquare(id);
                }
            }}>
                <h2 style={{
                    alignSelf: "start",
                }}>{id + 1}<br /><br />{selectedSquare == id ? <span>☺︎</span> : null}</h2>
            </div>
        );
    }

    return (
        <>
            <h3>Round {round}</h3>

            {stage != 3 ? <button style={{
                marginTop: "20px",
                marginBottom: "0",
                fontSize: "1em",
                opacity: selectedSquare != null && stage == 0 ? "100%" : 0,
            }} className={montserrat.className} onClick={() => {
                selectedSquare != null && stage == 0 ? updateStage(1) : null;
            }}>✔ Ready</button> : null}

            <p style={{
                opacity: stage == 2 || stage == 3 ? "100%" : 0
            }}>{stage == 2 ? `You survived! Round ${round + 1} coming up ..` : (stage == 3 ? `Game over! You made it through ${round - 1} round(s).` : "blah")}</p>
            
            {stage == 3 ? <button style={{
                marginTop: "20px",
                marginBottom: "0",
                fontSize: "1em",
            }} className={montserrat.className} onClick={() => {
                updateStage(0);
                updateRound(1);
                updateDangerSquare(null);
                updateDisplayDanger(null);
                selectSquare(null);
                currentDangerRun.current = 1;
            }}>Play Again</button> : null}

            <div style={{
                width: "55vh",
                height: "55vh",
                display: "flex",
                flexFlow: "row wrap",
                marginLeft: "auto",
                marginRight: "auto",
                marginTop: "20px"
            }}>
                <Corner id={0} />
                <Corner id={1} />
                <Corner id={3} />
                <Corner id={2} />
            </div>
        </>
    );
}
