"use client"
import { useState, useEffect, useRef } from "react";
import { Geist_Mono, Montserrat } from "next/font/google";

const geistMono = Geist_Mono({
    weight: ["400"]
});

const montserrat = Montserrat({
    weight: ["500"]
})

function generateSequence(length) {
    let sequence = [];
    
    for (let i = 0; i < length; i++) {
        let num = Math.floor(10*Math.random());

        sequence.push(num);
    }

    return sequence;
}

function evalGuess(guess, answer) {
    let evaluation = [];

    for (let i in guess) {
        if (guess[i] == answer[i]) {
            evaluation.push(2);
        } else if (answer.includes(guess[i])) {
            evaluation.push(1);
        } else {
            evaluation.push(0);
        }
    }

    return evaluation;
}

export default function CodeCrakker() {
    const SEQUENCE_LENGTH = 4;
    const NUM_GUESSES = 6;
    const [sequence, updateSequence] = useState([]);
    useEffect(() => updateSequence(generateSequence(SEQUENCE_LENGTH)), []);
    const guesses = useRef(new Array(SEQUENCE_LENGTH).fill(null));
    const refArray = new Array(NUM_GUESSES).fill(null).map(() => new Array(SEQUENCE_LENGTH).fill(null).map(() => useRef(null)));
    const currentLetter = useRef(0);
    const [status, updateStatus] = useState(null);

    useEffect(() => {
        if (refArray[0][0].current) {
            refArray[0][0].current.focus();
        }
    }, [refArray]);

    return (
        <>
            <p>
                <b>Green</b> means that number exists in that exact spot in the answer combination. <br />
                <b>Blue</b> means that number exists at least once in the answer combination, but not in that exact spot.* <br />
                <b>Red</b> means that number doesn't exist in the answer combination at all. <br />
                <sub>*No matter how many instances of that number exist in the answer combination, all guess instances of that number will be either blue or green.</sub>
            </p>

            {status != null ?
                <div style={{
                    backgroundColor: "#00000080",
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100vw",
                    height: "100vh"
                }}>
                    <div style={{
                        backgroundColor: "white",
                        marginLeft: "auto",
                        marginRight: "auto",
                        marginTop: "40vh",
                        width: "fit-content",
                        borderRadius: "20px",
                        padding: "20px",
                        boxShadow: "0px 0px 15px 10px #ffffff20",
                        animationName: "growIn",
                        animationDuration: "1s"
                    }}>
                        {status ?
                            <>
                                <h3>Success!</h3>
                                <p>You guessed it in <b>{status}</b> tries.</p>
                            </>
                        :
                            <>
                                <h3>Oops.</h3>
                                <p>You ran out of guesses!</p>
                                <p>The combination was <b>{sequence}</b>.</p>
                            </>
                        }
                        <button onClick={() => {
                            guesses.current = new Array(SEQUENCE_LENGTH).fill(null);
                            for (let i of refArray) {
                                for (let ii of i) {
                                    ii.current.disabled = false;
                                    ii.current.value = "";
                                    ii.current.style.backgroundColor = "transparent";
                                    ii.current.style.border = "1px solid black";
                                    ii.current.style.boxShadow = "none";
                                }
                            }
                            currentLetter.current = currentLetter.current + 1;
                            refArray[0][0].current.focus();
                            currentLetter.current = 0;
                            updateSequence(generateSequence(SEQUENCE_LENGTH));
                            window.scrollTo(0, 0);
                            updateStatus(null);
                        }} className={montserrat.className}>Play Again</button>
                    </div>
                </div>
            : null}

            {new Array(NUM_GUESSES).fill(null).map((blank, guessID) =>
                <div key={guessID}>
                    {sequence.map((i, n) =>
                        <input className={geistMono.className} type="text" style={{
                            fontSize: "3em",
                            width: "3em",
                            textAlign: "center",
                            margin: "20px",
                            border: "1px solid black",
                            borderRadius: "20px"
                        }} key={n} id={guessID.toString().concat(n)} onChange={e => {
                            let tempGuesses = guesses.current.slice();
                            tempGuesses[n] = Number(e.target.value);
                            guesses.current = tempGuesses;

                            if (e.target.value.length == 1) {
                                if (n == SEQUENCE_LENGTH - 1) {
                                    let evaluation = evalGuess(guesses.current, sequence);
                                    for (let iter in evaluation) {
                                        let input = refArray[guessID][iter].current;
                                        let color = evaluation[iter] == 2 ? "#289566" : (evaluation[iter] == 1 ? "#4C7DCD" : "#BC6767")
                                        input.style.backgroundColor = color;
                                        input.disabled = true;
                                        input.style.boxShadow = "0px 0px 20px 20px " + color + "20";
                                        input.style.border = "none";
                                    }
                                    
                                    if (guessID < NUM_GUESSES - 1) {
                                        currentLetter.current = 0;
                                        refArray[guessID + 1][0].current.focus();
                                    } else {
                                        refArray[guessID][n].current.blur();
                                    }

                                    if (JSON.stringify(evaluation) == JSON.stringify(new Array(SEQUENCE_LENGTH).fill(2))) {
                                        updateStatus(guessID + 1);
                                    } else if (guessID == NUM_GUESSES - 1) {
                                        updateStatus(false);
                                    }
                                } else {
                                    currentLetter.current ++;
                                    refArray[guessID][n + 1].current.focus();
                                }
                            }
                        }} onKeyDown={e => {
                            if (e.key == "Backspace") {
                                if (n > 0) {
                                    currentLetter.current --;
                                    refArray[guessID][n - 1].current.focus();
                                }
                            }
                        }} ref={refArray[guessID][n]} onBlur={() => {
                            if (n == currentLetter.current) {
                                refArray[guessID][n].current != null ? refArray[guessID][n].current.focus() : null;
                            }
                        }} />
                    )}
                </div>
            )}
        </>
    );
}