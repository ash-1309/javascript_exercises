// on mouse click draw one circle and next click one more circle. If there are 2 circles in the body remove all

document.body.addEventListener('click', (event) => {
  const allCircles = document.getElementsByClassName('circle');

  if (allCircles.length === 2) {
    Array.from(allCircles).forEach(circle => {
      document.body.removeChild(circle);
    });
  }

  if (allCircles.length < 2) {
    const xCoordinate = event.clientX;
    const yCoordinate = event.clientY;

    // radius can be in between 50 to 200
    const max = 200; const min = 50;
    const radius = Math.floor(Math.random() * (max - min + 1) + min);

    const circle = document.createElement('div');
    circle.className = 'circle';
    circle.style.position = 'absolute';
    circle.style.top = yCoordinate - radius + 'px';
    circle.style.left = xCoordinate - radius + 'px';
    circle.style.width = radius * 2 + 'px';
    circle.style.height = radius * 2 + 'px';
    document.body.appendChild(circle);
  }
});