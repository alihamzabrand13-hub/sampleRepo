document.addEventListener("DOMContentLoaded", function () {
  const pickCol = document.getElementById("PickCol");
  const colorDis = document.getElementById("ColDisp");
  pickCol.addEventListener("click", async () => {
    try {
      const eyeDropper = new EyeDropper();
      const selectCol = await eyeDropper.open();
      const hexCol = selectCol.sRGBHex;

      const ColDisp = ColorBlockInfoElement(hexCol);
      colorDis.appendChild(ColDisp);

      const ColBlock = ColBlockEle(hexCol);
      colorDis.appendChild(ColBlock);
    } catch (error) {
      console.log("Failed to copy text:", error);
    }

    function ColBlockEle(hexCol) {
      const ColBlock = document.createElement("div");
      ColBlock.style.width = "100%";
      ColBlock.style.height = "30px";
      ColBlock.style.borderRadius = "5px";
      ColBlock.style.cursor = "pointer";
      if (hexCol == "#fff" || hexCol == "#ffffff") {
        ColBlock.style.border = "1px solid black";
      }
      ColBlock.style.backgroundColor = hexCol;

      ColBlock.addEventListener("click", function () {
        copyToClipboard(hexCol);
      });
      return ColBlock;
    }
    function ColorBlockInfoElement(hexCol) {
      const colDisp = document.createElement("p");
      colDisp.innerHTML += `Picked Color:${hexCol}`;
      return colDisp;
    }
  });
  function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(
      () => {
        console.log("Text copied to clipbard SucccessFully");
      },
      (err) => {
        console.error("Failed to Text Copy:", err);
      },
    );
  }
});
