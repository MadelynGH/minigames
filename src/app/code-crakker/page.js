import Instructions from "../../_components/Instructions.js";
import CodeCrakker from "../../_components/CodeCrakker";

export default function Page() {
    return (
        <>
            <h2>Code Crakker</h2>
            <Instructions gameTitle="Code Crakker">You get six tries to guess a secret four-digit sequence of numbers (there may be repeat instances of the same digit). After each guess, it will color-code your answer to give you information that will help you crack the code. Try to guess it in as few guesses as possible. If you don't guess it in six or fewer guesses, you lose!</Instructions>
            <CodeCrakker />
        </>
    );
}3