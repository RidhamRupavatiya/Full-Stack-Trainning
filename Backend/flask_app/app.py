from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

todo_list = []

@app.route('/')
def index():
    return render_template('index.html', todos=todo_list)

@app.route('/add', methods=['POST'])
def add_todo():
    todo_item = request.form.get('todo_item')  # request.form.get: is a way to retrieve data that has been submitted.
    if todo_item:
        todo_list.append(todo_item)
    return redirect(url_for('index'))  # url_for: generates the URL for the given view function name

@app.route('/delete/<int:item_id>', methods=['GET'])
def delete_todo(item_id):   
    if 0 <= item_id < len(todo_list):
        todo_list.pop(item_id)  # remove the item from the list
    return redirect(url_for('index'))


@app.route('/edit/<int:item_id>', methods=['GET', 'POST'])
def edit_todo(item_id):
    if item_id < 0 or item_id >= len(todo_list):  # Ensure valid item_id
        return redirect(url_for('index'))
    
    if request.method == 'GET':
        # Display the current value in the form for editing
        return render_template('edit.html', todo=todo_list[item_id], item_id=item_id)
    
    if request.method == 'POST':
        # Update the to-do item with the new value
        todo_item = request.form.get('todo_item')
        if todo_item:
            todo_list[item_id] = todo_item
        return redirect(url_for('index'))  # redirect to the main page after update


if __name__ == "__main__":
    app.run(debug=True)