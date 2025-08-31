const formElement = document.getElementById('js-form')
const inputElement = document.getElementById('js-form-input')
const todoListElement = document.getElementById('js-todo-list')
formElement.addEventListener('submit',(event) => {
    event.preventDefault();
    const newDiv = document.createElement('div');
    const buttonDiv = document.createElement('div');
    const textDiv = document.createElement('div');
    const newEditButton = document.createElement('button');
    const checkboxInput = document.createElement('input');
    checkboxInput.setAttribute('type', 'checkbox');
    checkboxInput.className = 'me-2'
    newEditButton.textContent = '編集'
    newEditButton.className = 'btn btn-primary me-2'
    const newDeleteButton = document.createElement('button');
    newDeleteButton.textContent = '削除'
    newDeleteButton.className = 'btn btn-danger'
    newDeleteButton.addEventListener('click', (event) => {
        event.preventDefault();
        if (confirm('本当に削除してもよろしですか？')){
            const todoItem = newDeleteButton.parentElement.parentElement
            todoItem.remove()
        }
    })
    buttonDiv.appendChild(newEditButton)
    buttonDiv.appendChild(newDeleteButton)
    textDiv.appendChild(checkboxInput)
    newDiv.appendChild(textDiv)
    textDiv.innerHTML += inputElement.value
    newDiv.appendChild(buttonDiv)
    newDiv.className = 'list-group-item fs-3 d-flex justify-content-between';
    todoListElement.appendChild(newDiv);
})