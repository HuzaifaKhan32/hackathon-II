import sys
from pydantic import ValidationError
from src.todo.service import TodoService


def print_menu():
    print("\n--- Todo App ---")
    print("1. Add Task")
    print("2. List Tasks")
    print("3. Update Task")
    print("4. Complete Task")
    print("5. Delete Task")
    print("6. Exit")


def get_task_id(prompt="Enter Task ID: "):
    val = input(prompt).strip()
    if not val.isdigit():
        print("Error: Invalid ID. Please enter a positive integer.")
        return None
    return int(val)


def main():
    service = TodoService()

    while True:
        print_menu()
        choice = input("Enter choice: ").strip()

        if choice == "1":
            title = input("Enter title: ").strip()
            desc = input("Enter description (optional): ").strip() or None
            try:
                task = service.add_task(title, desc)
                print(f"Task added: ID {task.id}")
            except ValidationError as e:
                print(f"Error: {e}")
            except Exception as e:
                print(f"Error: {e}")

        elif choice == "2":
            tasks = service.list_tasks()
            if not tasks:
                print("No tasks found.")
            else:
                print("\nID  | Status | Title")
                print("-" * 30)
                for t in tasks:
                    status = "✓" if t.status == "completed" else " "
                    print(f"{t.id:<4}| [{status}]  | {t.title}")

        elif choice == "3":
            task_id = get_task_id()
            if task_id:
                title = (
                    input("Enter new title (leave blank to keep current): ").strip()
                    or None
                )
                desc = (
                    input(
                        "Enter new description (leave blank to keep current): "
                    ).strip()
                    or None
                )
                try:
                    service.update_task(task_id, title, desc)
                    print("Task updated.")
                except ValueError as e:
                    print(f"Error: {e}")
                except Exception as e:
                    print(f"Error: {e}")

        elif choice == "4":
            task_id = get_task_id()
            if task_id:
                try:
                    service.complete_task(task_id)
                    print("Task completed.")
                except ValueError as e:
                    print(f"Error: {e}")
                except Exception as e:
                    print(f"Error: {e}")

        elif choice == "5":
            task_id = get_task_id()
            if task_id:
                try:
                    service.delete_task(task_id)
                    print("Task deleted.")
                except ValueError as e:
                    print(f"Error: {e}")
                except Exception as e:
                    print(f"Error: {e}")

        elif choice == "6":
            print("Goodbye!")
            sys.exit(0)

        else:
            print("Invalid choice. Please try again.")


if __name__ == "__main__":
    main()
