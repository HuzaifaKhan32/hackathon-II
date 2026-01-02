import pytest
from uuid import uuid4
from unittest.mock import patch

def test_chat_endpoint(client):
    # Mock chat_service.process_message
    with patch("services.chat_service.process_message") as mock_process:
        mock_process.return_value = "Mock response"
        
        user_id = uuid4()
        response = client.post(
            f"/api/{user_id}/chat",
            json={"message": "Hello"}
        )
        
        assert response.status_code == 200
        assert response.json()["response"] == "Mock response"
        mock_process.assert_called_once()
