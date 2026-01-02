from unittest.mock import patch
from src.todo.main import main


# Helper to mock inputs
def run_cli_with_inputs(inputs):
    with patch("builtins.input", side_effect=inputs):
        with patch("sys.exit") as mock_exit:
            try:
                main()
            except StopIteration:
                pass  # End of inputs
            return mock_exit


def test_cli_exit():
    # 6 is Exit
    inputs = ["6"]
    mock_exit = run_cli_with_inputs(inputs)
    mock_exit.assert_called_with(0)


def test_cli_add_task():
    inputs = ["1", "New Task", "", "6"]
    with patch("builtins.print") as mock_print:
        run_cli_with_inputs(inputs)
        # Check if output contains success message
        # We can inspect call args list
        output = [call.args[0] for call in mock_print.call_args_list if call.args]
        assert any("Task added" in str(s) for s in output)


def test_cli_list_tasks_empty():
    inputs = ["2", "6"]
    with patch("builtins.print") as mock_print:
        run_cli_with_inputs(inputs)
        output = [call.args[0] for call in mock_print.call_args_list if call.args]
        assert "No tasks found." in output


def test_cli_invalid_choice():
    inputs = ["99", "6"]
    with patch("builtins.print") as mock_print:
        run_cli_with_inputs(inputs)
        output = [call.args[0] for call in mock_print.call_args_list if call.args]
        assert "Invalid choice. Please try again." in output


def test_cli_delete_not_found():
    inputs = ["5", "999", "6"]
    with patch("builtins.print") as mock_print:
        run_cli_with_inputs(inputs)
        output = [call.args[0] for call in mock_print.call_args_list if call.args]
        # Should print Error: Task with ID 999 not found
        assert any("Task with ID 999 not found" in str(s) for s in output)


def test_cli_invalid_id_input():
    inputs = ["5", "abc", "6"]
    with patch("builtins.print") as mock_print:
        run_cli_with_inputs(inputs)
        output = [call.args[0] for call in mock_print.call_args_list if call.args]
        assert "Error: Invalid ID. Please enter a positive integer." in output
