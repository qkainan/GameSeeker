from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health():
    assert client.get("/api/v1/health").json() == {"status": "ok"}


def test_search():
    response = client.get("/api/v1/games", params={"q": "合作 解谜"})
    assert response.json() == [{"title": "双人成行", "tags": ["合作", "解谜", "冒险"]}]


def test_query_limit():
    assert client.get("/api/v1/games", params={"q": "a" * 101}).status_code == 422
