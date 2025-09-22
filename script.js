const swiper = new Swiper('.swiper-container', {
  navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
  loop: false,
});

const addTextBtn = document.getElementById('addTextBtn');
const boldBtn = document.getElementById('boldBtn');
const italicBtn = document.getElementById('italicBtn');
const deleteBtn = document.getElementById('deleteBtn');
const fontFamilySelect = document.getElementById('fontFamily');
const fontSizeInput = document.getElementById('fontSize');
const fontColorInput = document.getElementById('fontColor');
const textAlignSelect = document.getElementById('textAlign');

let activeText = null;

addTextBtn.addEventListener('click', () => {
  const activeSlide = swiper.slides[swiper.activeIndex];
  const newText = document.createElement('div');
  newText.className = 'draggable';
  newText.contentEditable = true;
  newText.innerText = 'New Text';
  
  newText.style.fontFamily = fontFamilySelect.value;
  newText.style.fontSize = fontSizeInput.value + 'px';
  newText.style.color = fontColorInput.value;
  newText.style.textAlign = textAlignSelect.value;
  
  // Center in slide
  newText.style.left = '50%';
  newText.style.top = '50%';
  newText.style.transform = 'translate(-50%, -50%)';

  activeSlide.appendChild(newText);
  makeDraggable(newText);
  setActiveText(newText);
});

fontFamilySelect.addEventListener('change', () => { if (activeText) activeText.style.fontFamily = fontFamilySelect.value; });
fontSizeInput.addEventListener('input', () => { if (activeText) activeText.style.fontSize = fontSizeInput.value + 'px'; });
fontColorInput.addEventListener('input', () => { if (activeText) activeText.style.color = fontColorInput.value; });
textAlignSelect.addEventListener('change', () => { if (activeText) activeText.style.textAlign = textAlignSelect.value; });

boldBtn.addEventListener('click', () => { if (activeText) activeText.style.fontWeight = activeText.style.fontWeight === 'bold' ? 'normal' : 'bold'; });
italicBtn.addEventListener('click', () => { if (activeText) activeText.style.fontStyle = activeText.style.fontStyle === 'italic' ? 'normal' : 'italic'; });
deleteBtn.addEventListener('click', () => { if (activeText) { activeText.remove(); activeText = null; } });

function setActiveText(el) {
  if (activeText) activeText.style.outline = 'none';
  activeText = el;
  activeText.style.outline = '1px dashed red';
}

function makeDraggable(el) {
  el.addEventListener('mousedown', (e) => {
    setActiveText(el);
    let shiftX = e.clientX - el.getBoundingClientRect().left;
    let shiftY = e.clientY - el.getBoundingClientRect().top;

    function moveAt(pageX, pageY) {
      const slide = el.parentElement.getBoundingClientRect();
      let newLeft = pageX - slide.left - shiftX;
      let newTop = pageY - slide.top - shiftY;

      // Restrict inside slide
      newLeft = Math.max(0, Math.min(newLeft, slide.width - el.offsetWidth));
      newTop = Math.max(0, Math.min(newTop, slide.height - el.offsetHeight));

      el.style.left = newLeft + 'px';
      el.style.top = newTop + 'px';
      el.style.transform = 'none';
    }

    function onMouseMove(e) { moveAt(e.pageX, e.pageY); }

    document.addEventListener('mousemove', onMouseMove);
    el.onmouseup = () => { document.removeEventListener('mousemove', onMouseMove); el.onmouseup = null; };
  });
  el.ondragstart = () => false;
}
