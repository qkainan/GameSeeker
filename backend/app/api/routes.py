from fastapi import APIRouter, Query

from app.catalog.service import Game, search_games

router = APIRouter()


@router.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/games")
def games(q: str = Query("", max_length=100)) -> list[Game]:
    return search_games(q)
