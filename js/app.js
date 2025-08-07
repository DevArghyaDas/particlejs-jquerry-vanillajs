const box = document.querySelector(".box");

function pFn() {
  const elm = document.createElement("b");

  let translateX = Math.floor(Math.random() * 100);
  let translateY = Math.floor(Math.random() * 100);
  let shadowRn = Math.floor(Math.random() * 300);
  let randCol = `rgba(${Math.floor(Math.random() * 255)},${Math.floor(
    Math.random() * 255
  )},${Math.floor(Math.random() * 255)})`;

  elm.style.cssText = `box-shadow: ${shadowRn}px ${
    shadowRn + 100
  }px 0 ${randCol}, ${shadowRn + 100}px ${shadowRn}px 0 ${randCol}, ${
    -shadowRn + 100
  }px ${shadowRn - 100}px 0 ${randCol};background:${randCol}`;

  $("b").animate(
    {
      left: `${translateX}%`,
      top: `${translateY}%`,
    },
    3000
  );

  $("b").fadeOut(2000);

  $(".box").append(elm);

  setTimeout(function () {
    elm.remove();
  }, 2000);
}

setInterval(pFn, 100);

document.addEventListener("mousemove", (e) => {
  let x = e.clientX;
  let y = e.clientY;

  // box.style.cssText = `left:${x}px;top:${y}px`;
  box.setAttribute("style", `top: ${y - 15}px; left:  ${x - 15}px;`);
});
