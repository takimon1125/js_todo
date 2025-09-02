import { element } from "./html-util.js";

export class TodoItemView {
    /**
     * `todoItem`に対応するTodoアイテムのHTML要素を作成して返す
     * @param {TodoItemModel} todoItem
     * @param {function({id:number, completed: boolean})} onUpdateTodo チェックボックスの更新イベントリスナー
     * @param {function({id:number})} onDeleteTodo 削除ボタンのクリックイベントリスナー
     * @param {function({id:number})} onEditTodo 編集ボタンのクリックイベントリスナー
     * @param {function({id:number, title: string})} onEditSaveTodo タイトルの更新イベントリスナー
     * @returns {Element}
     */
    createElement(todoItem, { onUpdateTodo, onDeleteTodo, onEditTodo, onEditSaveTodo }) {
        const todoItemElement = todoItem.isEditable ? element`<li><input type="text" class="edit-todo" value="${todoItem.title}">
                                    <button class="edit-save-button">保存</button>
                                </li>`
            : todoItem.completed ? element`<li><input type="checkbox" class="checkbox" checked>
                                    <s>${todoItem.title}</s>
                                    <button class="edit">編集</button>
                                    <button class="delete">削除</button>
                                </li>`
            : element`<li><input type="checkbox" class="checkbox">
                                    ${todoItem.title}
                                    <button class="edit">編集</button>
                                    <button class="delete">削除</button>
                                </li>`;
        
        if (todoItem.isEditable){
            const editSaveButtonElement = todoItemElement.querySelector(".edit-save-button");
            editSaveButtonElement.addEventListener("click", () => {
                const editTodoInputElement = todoItemElement.querySelector(".edit-todo");
                onEditSaveTodo({
                    id: todoItem.id,
                    title: editTodoInputElement.value
                });
            });
        }else{
            const inputCheckboxElement = todoItemElement.querySelector(".checkbox");
            inputCheckboxElement.addEventListener("change", () => {
                onUpdateTodo({
                    id: todoItem.id,
                    completed: !todoItem.completed
                });
            });
            const deleteButtonElement = todoItemElement.querySelector(".delete");
            deleteButtonElement.addEventListener("click", () => {
                if (confirm("本当に削除してもよろしいですか？")){
                    onDeleteTodo({
                        id: todoItem.id
                    });
                }
            });
            const editButtonElement = todoItemElement.querySelector(".edit");
            editButtonElement.addEventListener("click", () => {
                onEditTodo({
                    id: todoItem.id
                });
            });

        }
        // 作成したTodoアイテムのHTML要素を返す
        return todoItemElement;
    }
}