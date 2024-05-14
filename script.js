
function submitForm(event) {
  event.preventDefault(); 
  const form = event.target; 
  const formData = new FormData(form); 
  formData.append("Resource", "Б5Аналитик")
  fetch('https://script.google.com/macros/s/AKfycbzxR28mlllwKTv9lI0MkumuJ_RjrJsOJCxUyqpxdH8yvMk9kJXArsm3Mq4QXcvKwBbnIg/exec', {
    method: 'POST',
    body: formData
  })
  .then(response => {
    if (response.ok) {
      alert('Данные успешно отправлены!'); 
      form.reset(); 
    } else {
      throw new Error('Ошибка при отправке данных');
    }
  })
  .catch(error => {
    console.error('Ошибка:', error);
    alert('Произошла ошибка при отправке данных. Пожалуйста, попробуйте еще раз.');
  });
}

const form = document.querySelector('.form');
form.addEventListener('submit', submitForm);


