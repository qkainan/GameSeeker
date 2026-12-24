from dataclasses import dataclass
from .library import PICKS


@dataclass(frozen=True)
class Game:
    title: str
    tags: tuple[str, ...]


GAMES = tuple(Game(p.title, tuple(p.tags.split())) for p in PICKS)


def search_games(query: str) -> list[Game]:
    terms = query.casefold().split()
    results = []
    for game in GAMES:
        text = " ".join((game.title, *game.tags)).casefold()
        if all(term in text for term in terms):
            results.append(game)
    return results
