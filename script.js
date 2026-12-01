let highestZ = 1;

function bringToFront(elmnt) {
    highestZ += 1;
    elmnt.style.zIndex = highestZ;
}

function dragElement(elmnt) {
    if (!elmnt) return;

    var currentX = 0, currentY = 0;
    var initialX = 0, initialY = 0;

    // Bring to front on click anywhere in the window
    elmnt.addEventListener('mousedown', function() {
        bringToFront(elmnt);
    });

    // Only start dragging from the header (falls back to whole element if no header exists)
    var header = document.getElementById(elmnt.id + "header");
    var dragHandle = header || elmnt;

    dragHandle.addEventListener('mousedown', function(e) {
        e.preventDefault();
        initialX = e.clientX;
        initialY = e.clientY;

        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    });

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();

        var moveX = e.clientX - initialX;
        var moveY = e.clientY - initialY;

        initialX = e.clientX;
        initialY = e.clientY;

        currentX += moveX;
        currentY += moveY;

        elmnt.style.transform = "translate(" + currentX + "px, " + currentY + "px)";
    }

    function closeDragElement() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}
dragElement(document.getElementById("welcome"));
dragElement(document.getElementById("about"));
dragElement(document.getElementById("credits"));
