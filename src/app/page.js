import Link from "next/link";

export default function Page() {
    return (
        <>
            <h2>Home</h2>
            <Link href="/code-crakker" className="link-button" style={{
                marginLeft: "auto",
                marginRight: "auto"
            }}>Code Crakker</Link>
        </>
    );
}