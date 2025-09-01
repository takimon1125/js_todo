import { EventEmitter } from "../EventEmitter.js";

export class TodoListModel extends EventEmitter {
    #items;
    /**
     * @param {TodoItemModel[]} [items] 初期アイテム一覧（デフォルトは空の配列）
     */
    constructor(items = []) {
        super();
        this.#items = items;
    }

    /**
     * TodoItemの合計個数を返す
     * @returns {number}
     */
    getTotalCount() {
        return this.#items.length;
    }

    /**
     * TodoItemの完了済みの合計個数を返す
     * @returns {number}
     */
    getCompletedTotalCount() {
        return this.#items.filter(todo => {
            return todo.completed;
        }).length;
    }

    /**
     * TodoItemの未完了の合計個数を返す
     * @returns {number}
     */
    getUnCompletedTotalCount() {
        return this.#items.filter(todo => {
            return !todo.completed;
        }).length;
    }

    /**
     * 表示できるTodoItemの配列を返す
     * @returns {TodoItemModel[]}
     */
    getTodoItems() {
        return this.#items;
    }

    /**
     * TodoListの状態が更新されたときに呼び出されるリスナー関数を登録する
     * @param {Function} listener
     */
    onChange(listener) {
        this.addEventListener("change", listener);
    }

    /**
     * 状態が変更されたときに呼ぶ。登録済みのリスナー関数を呼び出す
     */
    emitChange() {
        this.emit("change");
    }

    /**
     * TodoItemを追加する
     * @param {TodoItemModel} todoItem
     */
    addTodo(todoItem) {
        // タイトルが空のものは追加しない
        if (todoItem.isEmptyTitle()) {
            return;
        }
        this.#items.push(todoItem);
        this.emitChange();
    }

    /**
     * 指定したidのTodoItemのcompletedを更新する
     * @param {{ id:number, completed: boolean }}
     */
    updateTodo({ id, completed }) {
        // `id`が一致するTodoItemを見つけ、あるなら完了状態の値を更新する
        const todoItem = this.#items.find(todo => todo.id === id);
        if (!todoItem) {
            return;
        }
        todoItem.completed = completed;
        this.emitChange();
    }

    /**
     * 指定したidのTodoItemを削除する
     * @param {{ id: number }}
     */
    deleteTodo({ id }) {
        // `id`に一致しないTodoItemだけを残すことで、`id`に一致するTodoItemを削除する
        this.#items = this.#items.filter(todo => {
            return todo.id !== id;
        });
        this.emitChange();
    }

    /**
     * 指定したidのTodoItemのisEditableをtrueに更新する
     * @param {{ id: number }}
     */
    editTodo({ id }) {
        // `id`が一致するTodoItemを見つけ、あるなら完了状態の値を更新する
        const todoItem = this.#items.find(todo => todo.id === id);
        if (!todoItem) {
            return;
        }
        todoItem.isEditable = true;
        this.emitChange();
    }

    /**
     * 指定したidのTodoItemのタイトルを更新する
     * @param {{ id:number, title: string }}
     */
    editSaveTodo({ id, title }) {
        // タイトルが空のものは追加しない
        if (title.length === 0) {
            return;
        }
        // `id`が一致するTodoItemを見つけ、あるなら編集状態の値をfalseにして、タイトルを更新する
        const todoItem = this.#items.find(todo => todo.id === id);
        if (!todoItem) {
            return;
        }
        todoItem.title = title;
        todoItem.isEditable = false;
        this.emitChange();
    }
}