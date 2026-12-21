import Instructions from "../../_components/Instructions.js";
import GuessDaNumber from "../../_components/GuessDaNumber.js";

export default function Page() {
    return (
        <>
            <h2>Guess Da Number</h2>
            <Instructions gameTitle="Guess Da Number">The classic number-guessing game! Each turn, enter in a number and click "Check." It will then tell you if your number is too low, too high, or if you guessed it. Try to guess it in as few tries as possible!</Instructions>
            <GuessDaNumber />
        </>
    );
}