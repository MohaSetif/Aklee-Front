import T from "tesseract.js"

T.recognize('./IvV2y.png', 'eng', { logger: e => console.log(e) }).then((out) => console.log(out))