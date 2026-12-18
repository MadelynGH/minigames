"use client"
import { useState, useEffect, useRef } from "react";
import { Geist_Mono } from "next/font/google";

const geistMono = Geist_Mono({
    weight: ["400"]
});

function chooseSequence(length) {
    let sequence = [];
    
    for (let i = 0; i < length; i++) {
        let num = Math.floor(10*Math.random());
        // while (sequence.includes(num)) {
        //     num = Math.floor(10*Math.random());
        // }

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

    console.log(guess, answer);

    return evaluation;
}

export default function Tool() {
    const SEQUENCE_LENGTH = 4;
    const NUM_GUESSES = 6;
    const [sequence, updateSequence] = useState([]);
    useEffect(() => updateSequence(chooseSequence(SEQUENCE_LENGTH)), []);
    const guesses = new Array(NUM_GUESSES).fill([]);
    const refArray = guesses.map(() => new Array(SEQUENCE_LENGTH).fill(null).map(() => useRef(null)));
    let currentLetter = 0;

    return (
        <>
            <p>
                <b>Green</b> means that letter exists in that exact spot in the answer combination. <br />
                <b>Yellow</b> means that letter exists somewhere in the answer combination, but not in that exact spot.* <br />
                <b>Red</b> means that letter doesn't exist in the answer combination at all. <br />
                <sub>*No matter how many instances of that number exist in the answer combination, all guess instances of that number will be either yellow or green.</sub>
            </p>

            {guesses.map((guess, guessID) =>
            <div key={guessID}>
                {sequence.map((i, n) =>
                    <input className={geistMono.className} type="number" style={{
                        fontSize: "3em",
                        width: "3em",
                        textAlign: "center",
                        margin: "20px"
                    }} key={n} id={guessID.toString().concat(n)} onChange={e => {
                        guesses[guessID][n] = Number(e.target.value);
                        if (e.target.value.length == 1) {
                            if (n == SEQUENCE_LENGTH - 1) {
                                let evaluation = evalGuess(guesses[guessID], sequence);
                                for (let iter in evaluation) {
                                    refArray[guessID][iter].current.style.backgroundColor = evaluation[iter] == 2 ? "green" : (evaluation[iter] == 1 ? "yellow" : "red");
                                    refArray[guessID][iter].current.disabled = true;
                                }
                                if (guessID < NUM_GUESSES - 1) {
                                    currentLetter = 0;
                                    refArray[guessID + 1][0].current.focus();
                                } else {
                                    refArray[guessID][n].current.blur();
                                }
                            } else {
                                currentLetter ++;
                                refArray[guessID][n + 1].current.focus();
                            }
                        }
                    }} onKeyDown={e => {
                        if (e.key == "Backspace") {
                            if (n > 0) {
                                currentLetter --;
                                refArray[guessID][n - 1].current.focus();
                            }
                        }
                    }} ref={refArray[guessID][n]} onBlur={() => {
                        if (n == currentLetter) {
                            refArray[guessID][n].current.focus();
                        }
                    }} />
                )}
            </div>)}
        </>
    );
}