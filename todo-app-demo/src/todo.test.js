const TodoList = require('./todo');

describe('TodoList', () => {
  let list;

  beforeEach(() => {
    list = new TodoList();
  });

  test('add() creates a new item with an incrementing id', () => {
    const a = list.add('Buy milk');
    const b = list.add('Walk dog');

    expect(a.id).toBe(1);
    expect(b.id).toBe(2);
    expect(a.title).toBe('Buy milk');
    expect(a.completed).toBe(false);
  });

  test('add() trims whitespace from the title', () => {
    const item = list.add('  Clean room  ');
    expect(item.title).toBe('Clean room');
  });

  test('add() throws on an empty or non-string title', () => {
    expect(() => list.add('')).toThrow('Title must be a non-empty string');
    expect(() => list.add('   ')).toThrow();
    expect(() => list.add(undefined)).toThrow();
  });

  test('remove() deletes an existing item and returns true', () => {
    const item = list.add('Buy milk');
    expect(list.remove(item.id)).toBe(true);
    expect(list.list()).toHaveLength(0);
  });

  test('remove() returns false for a nonexistent id', () => {
    expect(list.remove(999)).toBe(false);
  });

  test('toggleComplete() flips the completed status', () => {
    const item = list.add('Buy milk');

    expect(list.toggleComplete(item.id)).toBe(true);
    expect(list.list()[0].completed).toBe(true);

    list.toggleComplete(item.id);
    expect(list.list()[0].completed).toBe(false);
  });

  test('toggleComplete() returns false for a nonexistent id', () => {
    expect(list.toggleComplete(999)).toBe(false);
  });

  test('list() filters by completed status', () => {
    const a = list.add('Buy milk');
    list.add('Walk dog');
    list.toggleComplete(a.id);

    expect(list.list({ completed: true })).toHaveLength(1);
    expect(list.list({ completed: false })).toHaveLength(1);
  });

  test('clear() empties the list and resets the id counter', () => {
    list.add('Buy milk');
    list.clear();

    expect(list.list()).toHaveLength(0);
    const item = list.add('New item');
    expect(item.id).toBe(1);
  });
});
