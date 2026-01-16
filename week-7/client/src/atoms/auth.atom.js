import { atom } from "jotai";

export const loggedInAtom = atom(false)
export const IsadminAtom = atom(true)
export const urlAtom = atom("http://localhost:3001")
export const imageurlAtom = atom([
    "src/image/ai.png",
    "src/image/aiml_course.png",
    "src/image/dsa.png",
    "src/image/ML.png",
    "src/image/systemdesign.png"
])
