/**
 * TodoList - a minimal in-memory to-do list used as the sample project
 * for the Git / CI / QA classroom exercise.
 */
class TodoList {
  constructor() {
    this.items = [];
    this.nextId = 1;
  }

  /**
   * Add a new item to the list.
   * @param {string} title
   * @returns {{id: number, title: string, completed: boolean}}
   */
  add(title) {
    if (typeof title !== 'string' || !title.trim()) {
      throw new Error('Title must be a non-empty string');
    }

    const item = {
      id: this.nextId++,
      title: title.trim(),
      completed: false,
    };

    this.items.push(item);
    return item;
  }

  /**
   * Remove an item by id.
   * @param {number} id
   * @returns {boolean} true if an item was removed
   */
  remove(id) {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) return false;
    this.items.splice(index, 1);
    return true;
  }

  /**
   * Toggle the completed state of an item.
   * @param {number} id
   * @returns {boolean} true if an item was found and toggled
   */
  toggleComplete(id) {
    const item = this.items.find((item) => item.id === id);
    if (!item) return false;
    item.completed = !item.completed;
    return true;
  }

  /**
   * List items, optionally filtered by completed state.
   * @param {{completed?: boolean}} [filter]
   * @returns {Array}
   */
  list(filter = {}) {
    if (filter.completed === undefined) return [...this.items];
    return this.items.filter((item) => item.completed === filter.completed);
  }

  /** Remove all items and reset id counter. */
  clear() {
    this.items = [];
    this.nextId = 1;
  }
}

module.exports = TodoList;
