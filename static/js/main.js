// main.js

function getMatchingButtons(numberButton) {
    let myValue = numberButton.getAttribute('data-value');
    let myTD = numberButton.parentNode;
    let myTR = myTD.parentNode;

    let buttons = [];

    // Check RIGHT sibling
    let nextTD = myTD.nextSibling;
    if (nextTD) {
        let nextButton = nextTD.querySelector('button');
        if (nextButton && nextButton.getAttribute('data-value') === myValue) {
            buttons.push(nextButton);
        }
    }

    // Check LEFT sibling
    let prevTD = myTD.previousSibling;
    if (prevTD) {
        let prevButton = prevTD.querySelector('button');
        if (prevButton && prevButton.getAttribute('data-value') === myValue) {
            buttons.push(prevButton);
        }
    }

    // Check ABOVE (previous row, same column index)
    let myIndex = Array.from(myTR.children).indexOf(myTD);
    let prevTR = myTR.previousSibling;
    if (prevTR) {
        let aboveTD = prevTR.children[myIndex];
        if (aboveTD) {
            let aboveButton = aboveTD.querySelector('button');
            if (aboveButton && aboveButton.getAttribute('data-value') === myValue) {
                buttons.push(aboveButton);
            }
        }
    }

    // Check BELOW (next row, same column index)
    let nextTR = myTR.nextSibling;
    if (nextTR) {
        let belowTD = nextTR.children[myIndex];
        if (belowTD) {
            let belowButton = belowTD.querySelector('button');
            if (belowButton && belowButton.getAttribute('data-value') === myValue) {
                buttons.push(belowButton);
            }
        }
    }

    return buttons;
}


function setupNumberButton(numberButton) {

    numberButton.addEventListener('click', function () {
        let buttons = getMatchingButtons(numberButton);

        if (buttons.length >= 2) {
            // 3 total (the clicked one + 2 or more neighbors) = valid match
            let total = (buttons.length + 1) * parseInt(numberButton.getAttribute('data-value'));

            // Remove all matching neighbor buttons (clear their parent TDs)
            for (const btn of buttons) {
                let td = btn.parentNode;
                td.innerHTML = '&nbsp;';
                td.setAttribute('class', 'Tile Tile--empty');
            }

            // Update the clicked button to the sum
            let newValue = String(total);
            numberButton.setAttribute('data-value', newValue);
            numberButton.textContent = newValue;
        }
    });

    numberButton.addEventListener('mouseover', function () {
        let buttons = getMatchingButtons(numberButton);
        if (buttons.length >= 2) {
            // Highlight the clicked tile's TD
            numberButton.parentNode.classList.add('Tile--highlight');
            // Highlight all matching neighbor TDs
            for (const btn of buttons) {
                btn.parentNode.classList.add('Tile--highlight');
            }
        }
    });

    numberButton.addEventListener('mouseleave', function () {
        let buttons = getMatchingButtons(numberButton);
        // Always remove highlights (even if < 2, in case state changed)
        numberButton.parentNode.classList.remove('Tile--highlight');
        for (const btn of buttons) {
            btn.parentNode.classList.remove('Tile--highlight');
        }
    });
}

console.log('Main.js loaded!');
