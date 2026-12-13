/**
 * Bir görevin veri yapısı.
 * @typedef {Object} Todo
 * @property {number} id
 * @property {string} title
 * @property {boolean} done
 */

/** @returns {Todo} */
export const createTodo = (title) => ({ id: Date.now(), title, done: false });
