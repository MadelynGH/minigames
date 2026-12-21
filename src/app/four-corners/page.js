import Instructions from "../../_components/Instructions.js";
import FourCorners from "../../_components/FourCorners.js";

export default function Page() {
    return (
        <>
            <h2>Four Corners</h2>
            <Instructions gameTitle="Four Corners">Each round, choose a corner to dwell in. It will then pick an elimination corner, and if you're in the corner it ends up picking, you're out! Try to survive as many rounds as possible.</Instructions>
            <FourCorners />
        </>
    );
}