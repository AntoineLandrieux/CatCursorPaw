
/**
 * 
 * Cat Cursor Paw
 * This extension replaces the cursor with a cat emoji and leaves paw prints
 * 
 * Antoine LANDRIEUX (WTFPL 2025)
 * <https://github.com/AntoineLandrieux/CatCursorPaw>
 * 
 */

console.log("Starting `cat pointer` extension...");

// This function returns a CSS cursor value with a cat emoji
const getCatCursor = () => {

    return `url('\
        data:image/svg+xml;utf8,\
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32">\
            <text y="24" font-size="24">😺</text>\
        </svg>\
    ')`;

};

// Set the cursor to a cat emoji
document
    .body
    .style
    .cursor = `${getCatCursor()} 16 16, auto`;

// Add a mousemove event listener to create paw prints
window.addEventListener("mousemove", (event) => {

    let span = document.createElement("span");

    span.innerText = "🐾";

    /**
     * 
     * CSS:
     * 
     *  span {
     *    position: absolute;
     *    z-index: 1000000000;
     *    top: (event.clientY)px;
     *    left: (event.clientX)px;
     *  }
     * 
     */

    span
        .style
        .position = "absolute";
    span
        .style
        .zIndex = "1000000000";
    span
        .style
        .top = `${event.clientY}px`;
    span
        .style
        .left = `${event.clientX}px`;
    span
        .style
        .userSelect = "none";
    span
        .style
        .userInteraction = "none";

    document.body.append(span);

    setTimeout(() => {

        span.remove();

    }, 500);

});
