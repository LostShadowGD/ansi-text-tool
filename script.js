const colourArray = [
  "#000000",
  "#800000",
  "#008000",
  "#808000",
  "#000080",
  "#800080",
  "#008080",
  "#c0c0c0",
  "#808080",
  "#ff0000",
  "#00ff00",
  "#ffff00",
  "#0000ff",
  "#ff00ff",
  "#00ffff",
  "#ffffff",
  "#000000fe",
  "#00005f",
  "#000087",
  "#0000af",
  "#0000d7",
  "#0000fffe",
  "#005f00",
  "#005f5f",
  "#005f87",
  "#005faf",
  "#005fd7",
  "#005fff",
  "#008700",
  "#00875f",
  "#008787",
  "#0087af",
  "#0087d7",
  "#0087ff",
  "#00af00",
  "#00af5f",
  "#00af87",
  "#00afaf",
  "#00afd7",
  "#00afff",
  "#00d700",
  "#00d75f",
  "#00d787",
  "#00d7af",
  "#00d7d7",
  "#00d7ff",
  "#00ff00fe",
  "#00ff5f",
  "#00ff87",
  "#00ffaf",
  "#00ffd7",
  "#00fff2",
  "#5f0000",
  "#5f005f",
  "#5f0087",
  "#5f00af",
  "#5f00d7",
  "#5f00ff",
  "#5f5f00",
  "#5f5f5f",
  "#5f5f87",
  "#5f5faf",
  "#5f5fd7",
  "#5f5fff",
  "#5f8700",
  "#5f875f",
  "#5f8787",
  "#5f87af",
  "#5f87d7",
  "#5f87ff",
  "#5faf00",
  "#5faf5f",
  "#5faf87",
  "#5fafaf",
  "#5fafd7",
  "#5fafff",
  "#5fd700",
  "#5fd75f",
  "#5fd787",
  "#5fd7af",
  "#5fd7d7",
  "#5fd7ff",
  "#5fff00",
  "#5fff5f",
  "#5fff87",
  "#5fffaf",
  "#5fffd7",
  "#5fffff",
  "#870000",
  "#87005f",
  "#870087",
  "#8700af",
  "#8700d7",
  "#8700ff",
  "#875f00",
  "#875f5f",
  "#875f87",
  "#875faf",
  "#875fd7",
  "#875fff",
  "#878700",
  "#87875f",
  "#878787",
  "#8787af",
  "#8787d7",
  "#8787ff",
  "#87af00",
  "#87af5f",
  "#87af87",
  "#87afaf",
  "#87afd7",
  "#87afff",
  "#87d700",
  "#87d75f",
  "#87d787",
  "#87d7af",
  "#87d7d7",
  "#87d7ff",
  "#87ff00",
  "#87ff5f",
  "#87ff87",
  "#87ffaf",
  "#87ffd7",
  "#87ffff",
  "#af0000",
  "#af005f",
  "#af0087",
  "#af00af",
  "#af00d7",
  "#af00ff",
  "#af5f00",
  "#af5f5f",
  "#af5f87",
  "#af5faf",
  "#af5fd7",
  "#af5fff",
  "#af8700",
  "#af875f",
  "#af8787",
  "#af87af",
  "#af87d7",
  "#af87ff",
  "#afaf00",
  "#afaf5f",
  "#afaf87",
  "#afafaf",
  "#afafd7",
  "#afafff",
  "#afd700",
  "#afd75f",
  "#afd787",
  "#afd7af",
  "#afd7d7",
  "#afd7ff",
  "#afff00",
  "#afff5f",
  "#afff87",
  "#afffaf",
  "#afffd7",
  "#afffff",
  "#d70000",
  "#d7005f",
  "#d70087",
  "#d700af",
  "#d700d7",
  "#d700ff",
  "#d75f00",
  "#d75f5f",
  "#d75f87",
  "#d75faf",
  "#d75fd7",
  "#d75fff",
  "#d78700",
  "#d7875f",
  "#d78787",
  "#d787af",
  "#d787d7",
  "#d787ff",
  "#d7af00",
  "#d7af5f",
  "#d7af87",
  "#d7afaf",
  "#d7afd7",
  "#d7afff",
  "#d7d700",
  "#d7d75f",
  "#d7d787",
  "#d7d7af",
  "#d7d7d7",
  "#d7d7ff",
  "#d7ff00",
  "#d7ff5f",
  "#d7ff87",
  "#d7ffaf",
  "#d7ffd7",
  "#d7ffff",
  "#ff0000fe",
  "#ff005f",
  "#ff0087",
  "#ff00af",
  "#ff00d7",
  "#ff00fffe",
  "#ff5f00",
  "#ff5f5f",
  "#ff5f87",
  "#ff5faf",
  "#ff5fd7",
  "#ff5fff",
  "#ff8700",
  "#ff875f",
  "#ff8787",
  "#ff87af",
  "#ff87d7",
  "#ff87ff",
  "#ffaf00",
  "#ffaf5f",
  "#ffaf87",
  "#ffafaf",
  "#ffafd7",
  "#ffafff",
  "#ffd700",
  "#ffd75f",
  "#ffd787",
  "#ffd7af",
  "#ffd7d7",
  "#ffd7ff",
  "#ffff00fe",
  "#ffff5f",
  "#ffff87",
  "#ffffaf",
  "#ffffd7",
  "#fffffffe",
  "#080808",
  "#121212",
  "#1c1c1c",
  "#262626",
  "#303030",
  "#3a3a3a",
  "#444444",
  "#4e4e4e",
  "#585858",
  "#626262",
  "#6c6c6c",
  "#767676",
  "#808080fe",
  "#8a8a8a",
  "#949494",
  "#9e9e9e",
  "#a8a8a8",
  "#b2b2b2",
  "#bcbcbc",
  "#c6c6c6",
  "#d0d0d0",
  "#dadada",
  "#e4e4e4",
  "#eeeeee",
  null
];

let selectedForegroundColour = null;
let selectedBackgroundColour = null;
let selectedForegroundColourCode = null;
let selectedBackgroundColourCode = null;

function makeFGColourArray() {
    let grid = document.getElementById("fg-colours-array");

    for (let colour in colourArray) {
        let currentHexCode = colourArray[colour];
        
        let button = document.createElement("div");
        button.id = ["c", colour.toString()].join("");
        button.className = "fg-colour-button";
        button.style.backgroundColor = currentHexCode;
        button.onclick = function(e) {setForegroundColour(colour); createPreview(); createCode();};
        button.oncontextmenu = function(e) {e.preventDefault(); setBackgroundColour(colour); createPreview(); createCode();};
        button.innerHTML = "<p style='color: #00000001; user-select: none;'>BG</p>";
        grid.append(button);

        if (colour == 15 || colour == 231 || colour == 255) {
            grid.append(document.createElement("br"));
            grid.append(document.createElement("br"));
        };
    };
};

function setForegroundColour(colourID) {
    if (colourID == 256) {
        colourID = 15
    }

    let oldButtonID = colourArray.indexOf(selectedForegroundColour);
    let old = document.getElementById(["c", oldButtonID.toString()].join(""));
    if (old) {
        if (old.innerHTML != "<p class='colour-button-bg-text' style='user-select: none;'>BG</p>") {
            old.style.borderColor = "#9e9c9c40";
            old.style.borderWidth = "2px";
        };
    }

    let selected = document.getElementById(["c", colourID.toString()].join(""));
    selected.style.borderColor = "#050505";
    selected.style.borderWidth = "2px";

    selectedForegroundColour = colourArray[colourID];
    selectedForegroundColourCode = colourID;

    let preview = document.querySelector("fgcp");
    let total = 0;
    ((selectedForegroundColour.replace("#", "")).match(new RegExp('.{1,2}', 'g'))).forEach(function(value) {total += parseInt(value, 16)}) // add up R, G, B in the worst way possible
    if ((total / 3) >= 180) {
        preview.style.textShadow = "-1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000";
    } else {
        preview.style.textShadow = "";
    }
    preview.innerHTML = ["■ ", colourID.toString()].join("");
    preview.style.color = selectedForegroundColour;
};

function setBackgroundColour(colourID) {
    let oldButtonID = colourArray.indexOf(selectedBackgroundColour);
    let old = document.getElementById(["c", oldButtonID.toString()].join(""));
    if (old) {
        if (old.innerHTML != "<p class='colour-button-bg-text' style='user-select: none;'>BG</p>") {
            old.style.borderColor = "#9e9c9c40";
            old.style.borderWidth = "2px";
            old.innerHTML = "<p class='colour-button-bg-text' style='color: #00000001;'>BG</p>";
        };
    };

    let selected = document.getElementById(["c", colourID.toString()].join(""));
    selected.style.borderColor = "#9e9c9c40";
    selected.style.borderWidth = "2px";

    selected.innerHTML = "<p class='colour-button-bg-text' style='user-select: none;'>BG</p>";

    selectedBackgroundColour = colourArray[colourID];
    selectedBackgroundColourCode = colourID;

    if (colourID != 256) {
        let preview = document.querySelector("bgcp");
        preview.innerHTML = ["■ ", colourID.toString()].join("");
        preview.style.color = selectedBackgroundColour;
    } else {
        let preview = document.querySelector("bgcp");
        preview.innerHTML = ["null"].join("");
        preview.style.color = "#000000";
    }

    if (selectedForegroundColour == selectedBackgroundColour) {
        selected.style.borderColor = "#050505";
        selected.style.borderWidth = "2px";
    }
};

function createPreview() {
    let preview = document.getElementById("text-preview");
    let textInputBox = document.getElementById("text-input");

    preview.textContent = textInputBox.value;
    preview.style.color = selectedForegroundColour;
    if (selectedBackgroundColour) {
        preview.style.backgroundColor = selectedBackgroundColour;
    } else {
        preview.style.backgroundColor = "#000000e0";
    }

    let bold = document.getElementById("bold");
    let italic = document.getElementById("italic");
    let underline = document.getElementById("underline");
    let strikethrough = document.getElementById("strikethrough");

    if (bold.checked) {
        preview.style.fontWeight = "600";
    } else {
        preview.style.fontWeight = "400";
    };

    if (italic.checked) {
        preview.style.fontStyle = "italic";
    } else {
        preview.style.fontStyle = "normal";
    };

    preview.style.textDecoration = "none";
    if (underline.checked) {
        preview.style.textDecoration = "underline";
    };

    if (strikethrough.checked) {
        preview.style.textDecoration = "line-through";
    };

    if (underline.checked && strikethrough.checked) {
        preview.style.textDecoration = "line-through underline";
    };
};

function createCode() {
    let escape = document.getElementById("escape").value;

    let reset
    if (document.getElementById("ending").value == "Yes") {
        reset = [escape, "[0m"].join("");
    } else {
        reset = "";
    }

    let bold = document.getElementById("bold");
    let italic = document.getElementById("italic");
    let underline = document.getElementById("underline");
    let strikethrough = document.getElementById("strikethrough");

    let formatting = "";
    
    if (bold.checked) {
        formatting += "1;"
    };
    if (italic.checked) {
        formatting += "3;"
    };
    if (underline.checked) {
        formatting += "4;"
    };
    if (strikethrough.checked) {
        formatting += "9;"
    };

    let FGcolour = ["38;5;", selectedForegroundColourCode.toString(), ";"].join("");

    let BGcolour = "";
    if (selectedBackgroundColourCode != 256) {
        BGcolour = ["48;5;", selectedBackgroundColourCode.toString(), ";"].join("");
    };

    let text = document.getElementById("text-input").value;

    let code = [escape, "[", formatting, FGcolour, BGcolour, "m", text, reset].join("").replaceAll(";m", "m");

    document.getElementById("text-code").textContent = code;
};

window.onload = function() {
    makeFGColourArray();
    setForegroundColour(15);
    setBackgroundColour(256);

    function cFunc() {
        createPreview();
        createCode();
        console.log("clicked")
    };
    document.getElementById("text-input").oninput = cFunc;
    document.querySelectorAll(".checkbox").forEach(function(value) {value.onclick = cFunc});
    document.querySelectorAll("select").forEach(function(value) {value.oninput = cFunc});
    
    cFunc();
};
