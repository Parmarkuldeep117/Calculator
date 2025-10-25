
const display = document.getElementById("display")
const LiveResults = document.getElementById("liveResult")

function appendToDisplay(write) {
    display.value += write;
    LiveResults.textContent = ""
    showLiveResult();
}

function calculate() {
    try {
        let expressions = display.value
        let results = eval(expressions)
        display.value = results
        LiveResults.textContent = `${expressions} = ${results}`
    } catch {
        display.value = "error"
        LiveResults.textContent = ""
    }
}

function showLiveResult() {
    if (display.value.trim() === "") {
        LiveResults.textContent = ""
        return;
    }
    try {
        let expressions = display.value
        let results = eval(expressions)
        if (results !== undefined && !isNaN(results)) {
            LiveResults.textContent = new Intl.NumberFormat().format(results), expressions
            // LiveResults.textContent = `${expressions} = ${results}`
        }

    } catch {
        LiveResults.textContent = ""
    }
}

function clearDisplay() {
    display.value = ""
    LiveResults.textContent = ""

}