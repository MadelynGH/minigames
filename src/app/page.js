import Link from "next/link";

export default function Page() {
    return (
        <>
            <h2>Home</h2>
            <Link href="/code-crakker" className="link-button">Code Crakker</Link>
            <Link href="/memory-mania" className="link-button">Memory Mania</Link>
            <Link href="/guess-da-number" className="link-button">Guess Da Number</Link>
            <Link href="/color-sequences" className="link-button">Color Sequences</Link>
            <Link href="/four-corners" className="link-button">Four Corners</Link>
        </>
    );
}