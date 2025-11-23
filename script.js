let body = document.querySelector("body");
let piano = document.querySelector("#piano");
let arr = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'z', 'x', 'c', 'v', 'b', 'n', 'm'];
let acc = "";
arr.forEach(function (ele, i) {
    acc += `<div data-type="${i}" class="key"><p>${ele}</p></div>`;
})
piano.innerHTML = acc;

let audios = {
    0: "audio/A0.mp3",
    1: "audio/A1.mp3",
    2: "audio/A2.mp3",
    3: "audio/A3.mp3",
    4: "audio/A4.mp3",
    5: "audio/A5.mp3",
    6: "audio/A6.mp3",
    7: "audio/A7.mp3",
    8: "audio/C1.mp3",
    9: "audio/C2.mp3",
    q: "audio/C3.mp3",
    w: "audio/C4.mp3",
    e: "audio/C5.mp3",
    r: "audio/C6.mp3",
    t: "audio/C7.mp3",
    y: "audio/C8.mp3",
    u: "audio/Ds1.mp3",
    i: "audio/Ds2.mp3",
    o: "audio/Ds3.mp3",
    p: "audio/Ds4.mp3",
    a: "audio/Ds5.mp3",
    s: "audio/Ds6.mp3",
    d: "audio/Ds7.mp3",
    f: "audio/Fs1.mp3",
    g: "audio/Fs2.mp3",
    h: "audio/Fs3.mp3",
    j: "audio/Fs4.mp3",
    k: "audio/Fs5.mp3",
    l: "audio/Fs6.mp3",
    z: "audio/Fs7.mp3",
    x: "audio/30.mp3",
    c: "audio/31.mp3",
    v: "audio/32.mp3",
    b: "audio/33.mp3",
    n: "audio/34.mp3",
    m: "audio/35.mp3",
}

body.addEventListener("keydown", (dets) => {
    if (!audios[dets.key]) { }
    else {
        let note = new Audio(`${audios[dets.key]}`);
        note.play();
    }
})