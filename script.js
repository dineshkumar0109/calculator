let string = "";
let memory = 0; // Memory variable

function updateMemoryDisplay() {
    document.getElementById('memory-display').innerText = "Memory: " + memory;
}

let buttons = document.querySelectorAll('.button');
Array.from(buttons).forEach((button) => {
    button.addEventListener('click', (e) => {
        if (e.target.innerHTML == '=') {
            string = eval(string);
            document.querySelector('input').value = string;
        }
        else if (e.target.innerHTML == 'C') {
            string = "";
            document.querySelector('input').value = string;
        }
        else if (e.target.innerHTML == 'M+') {
            // Add current value to memory
            let currentValue = Number(document.querySelector('input').value) || 0;
            memory += currentValue;
            updateMemoryDisplay();
        }
        else if (e.target.innerHTML == 'M-') {
            // Subtract current value from memory
            let currentValue = Number(document.querySelector('input').value) || 0;
            memory -= currentValue;
            updateMemoryDisplay();
        }
        else {
            var ch = string.charAt(string.length - 1);
            if (
                (ch == '+' || ch == '-' || ch == '*' || ch == '/') &&
                (e.target.innerHTML == '+' || e.target.innerHTML == '-' || e.target.innerHTML == '*' || e.target.innerHTML == '/')
            ) {
                string = string.slice(0, -1);
            }
            string = string + e.target.innerHTML;
            document.querySelector('input').value = string;
        }
    })
});