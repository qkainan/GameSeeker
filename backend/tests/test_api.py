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


def test_picks():
    picks = client.get("/api/v1/picks").json()
    assert len({p["id"] for p in picks}) == len(picks) >= 12
    assert all(p["reason"] and p["caution"] for p in picks)
    assert {s for p in picks for s in p["platforms"].split()} == {"PC", "手机", "主机"}
