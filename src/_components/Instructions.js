"use client"
import { useState, useEffect, useRef } from "react";
import { Montserrat, Geist_Mono } from "next/font/google";

const montserrat = Montserrat({
    weight: ["500"]
});

const geistMono = Geist_Mono({
    weight: ["500"]
});

export default function Instructions({ gameTitle, children }) {
    const [open, updateOpen] = useState(false);
    const mouseOverPopup = useRef(false);

    useEffect(() => {
        if (open) {
            document.body.style.pointerEvents = "none";
        } else {
            document.body.style.pointerEvents = "auto";
            mouseOverPopup.current = false;
        }
    }, [open]);

    return (
        <>
            <button className={`${montserrat.className} standardHover`} style={{
                position: "fixed",
                top: "30px",
                right: "30px",
                marginTop: 0,
                fontSize: "1em",
                boxShadow: "none",
                width: "1em",
                height: "1em",
                boxSizing: "content-box",
                borderRadius: "2em"
            }} onClick={() => updateOpen(true)}>i</button>

            {open ?
                <>
                    <div style={{
                        position: "fixed",
                        width: "100vw",
                        height: "100vh",
                        top: 0,
                        left: 0,
                        backgroundColor: "#00000080",
                        backdropFilter: "blur(10px)",
                        pointerEvents: "auto"
                    }} onClick={() => {
                        if (!(mouseOverPopup.current)) {
                            updateOpen(false);
                        }
                    }}>
                        <div style={{
                            backgroundColor: "white",
                            marginLeft: "auto",
                            marginRight: "auto",
                            marginTop: "30vh",
                            padding: "20px",
                            borderRadius: "20px",
                            boxShadow: "0px 0px 15px 10px #ffffff20",
                            animationName: "growIn",
                            animationDuration: "1s",
                            boxSizing: "border-box",
                            maxWidth: "500px"
                        }} onMouseEnter={() => mouseOverPopup.current = true} onMouseLeave={() => mouseOverPopup.current = false}>
                            <button style={{
                                border: "none",
                                boxShadow: "none",
                                position: "relative",
                                margin: 0,
                                padding: "5px",
                                paddingBottom: "10px",
                                fontSize: "1.5em",
                                left: "calc(100% - 35px)",
                            }} className={`${geistMono.className} standardHover`} onClick={() => {
                                updateOpen(false);
                            }}>x</button>
                            <h2 style={{
                                marginTop: 0,
                                marginLeft: "50px",
                                marginRight: "50px"
                            }}>{gameTitle}</h2>
                            <p>{children}</p>
                        </div>
                    </div>
                </>
            : null}
        </>
    );
}