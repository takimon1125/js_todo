// ユニークなIDを管理する変数
let todoIdx = 0;

export class TodoItemModel {
    /** @type {number} TodoアイテムのID */
    id;
    /** @type {string} Todoアイテムのタイトル */
    title;
    /** @type {boolean} Todoアイテムが完了済みならばtrue、そうでない場合はfalse */
    completed;
    /** @type {boolean} Todoアイテムが編集中ならばtrue、そうでない場合はfalse */
    isEditable;

    /**
     * @param {{ title: string, completed: boolean, isEditable: boolean }}
     */
    constructor({ title, completed, isEditable }) {
        // idは連番となり、それぞれのインスタンス毎に異なる
        this.id = todoIdx++;
        this.title = title;
        this.completed = completed;
        this.isEditable = isEditable;
    }

    /**
     * タイトルが空文字列の場合にtrueを返す
     * @returns {boolean}
     */
    isEmptyTitle() {
        return this.title.length === 0;
    }
}