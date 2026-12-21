import Instructions from "../../_components/Instructions.js";
import ColorSequences from "../../_components/ColorSequences.js";

export default function Page() {
    return (
        <>
            <h2>Color Sequences</h2>
            <Instructions gameTitle="Color Sequences">Each round, it will show you a sequence of colors for you to memorize, displaying one color-item at a time. Each color-item will be shown for about one second. After it's done showing you the sequence, you will have to reconstruct it from memory. If you get it wrong, you're out! Try to get through as many rounds as possible.</Instructions>
            <ColorSequences />
        </>
    );
}