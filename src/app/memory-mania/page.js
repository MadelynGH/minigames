import MemoryMania from "../../_components/MemoryMania.js";
import Instructions from "../../_components/Instructions.js";

export default function Page() {
    return (
        <>
            <h2>Memory Mania</h2>
            <Instructions gameTitle="Memory Mania">The classic memory matching game. Each turn, you get to look at two cards. If they match, they disappear (once you're done looking at them). If they don't, they flip back over once you're done looking at them. Your goal is to get rid of all the cards in as few turns as possible!</Instructions>
            <MemoryMania />
        </>
    );
}