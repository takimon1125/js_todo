import { render } from "./view/html-util.js";
import { TodoListView } from "./view/TodoListView.js";
import { TodoItemModel } from "./model/TodoItemModel.js";
import { TodoListModel } from "./model/TodoListModel.js";

export class App {
    #todoListView = new TodoListView();
    #todoListModel = new TodoListModel([]);

    formElement;
    formInputElement;
    todoCountElement;
    todoListContainerElement;
    // 紐づけするHTML要素を引数として受け取る
    constructor({ formElement, formInputElement, todoListContainerElement, todoCountElement }) {
        this.formElement = formElement;
        this.formInputElement = formInputElement;
        this.todoCountElement = todoCountElement;
        this.todoListContainerElement = todoListContainerElement;
    }

    /**
     * Todoを追加時に呼ばれるリスナー関数
     * @param {string} title
     */
    #handleAdd = (title) => {
        this.#todoListModel.addTodo(new TodoItemModel({ title, completed: false, isEditable: false }));
    };

    /**
     * Todoの状態を更新時に呼ばれるリスナー関数
     * @param {{ id:number, completed: boolean }}
     */
    #handleUpdate = ({ id, completed }) => {
        this.#todoListModel.updateTodo({ id, completed });
    };

    /**
     * Todoを削除時に呼ばれるリスナー関数
     * @param {{ id: number }}
     */
    #handleDelete = ({ id }) => {
        this.#todoListModel.deleteTodo({ id });
    };

    /**
     * Todoの編集ボタンが押された時に呼ばれるリスナー関数
     * @param {}
     */
    #handleEdit = ({ id }) => {
        this.#todoListModel.editTodo({ id });
    };

    /**
     * Todoのタイトルを更新時に呼ばれるリスナー関数
     * @param {{ id: number, title: string }}
     */
    #handleEditSave = ({ id, title }) => {
        this.#todoListModel.editSaveTodo({ id, title });
    };

    /**
     * フォームを送信時に呼ばれるリスナー関数
     * @param {Event} event
     */
    #handleSubmit = (event) => {
        event.preventDefault();
        const inputElement = this.formInputElement;
        this.#handleAdd(inputElement.value);
        inputElement.value = "";
    };

    /**
     * TodoListViewが変更した時に呼ばれるリスナー関数
     */
    #handleChange = () => {
        const todoCountElement = this.todoCountElement;
        const todoListContainerElement = this.todoListContainerElement;
        const todoItems = this.#todoListModel.getTodoItems();
        const todoListElement = this.#todoListView.createElement(todoItems, {
            // Appに定義したリスナー関数を呼び出す
            onUpdateTodo: ({ id, completed }) => {
                this.#handleUpdate({ id, completed });
            },
            onDeleteTodo: ({ id }) => {
                this.#handleDelete({ id });
            },
            onEditTodo: ({ id }) => {
                this.#handleEdit({ id });
            },
            onEditSaveTodo: ({ id, title }) => {
                this.#handleEditSave({ id, title });
            }
        });
        render(todoListElement, todoListContainerElement);
        todoCountElement.textContent = `全てのタスク： ${this.#todoListModel.getTotalCount()} 完了済み：${this.#todoListModel.getCompletedTotalCount()} 未完了：${this.#todoListModel.getUnCompletedTotalCount()}`;
    };

    /**
     * アプリとDOMの紐づけを登録する関数
     */
    mount() {
        this.#todoListModel.onChange(this.#handleChange);
        this.formElement.addEventListener("submit", this.#handleSubmit);
    }

    /**
     * アプリとDOMの紐づけを解除する関数
     */
    unmount() {
        this.#todoListModel.offChange(this.#handleChange);
        this.formElement.removeEventListener("submit", this.#handleSubmit);
    }
}
