from dataclasses import dataclass


@dataclass(frozen=True)
class Game:
    title: str
    tags: tuple[str, ...]


# Local fixtures for testing the API contract.
GAMES = (
    Game("星露谷物语", ("经营", "种田", "合作")),
    Game("空洞骑士", ("探索", "动作", "单人")),
    Game("双人成行", ("合作", "解谜", "冒险")),
)


def search_games(query: str) -> list[Game]:
    terms = query.casefold().split()
    results = []
    for game in GAMES:
        text = " ".join((game.title, *game.tags)).casefold()
        if all(term in text for term in terms):
            results.append(game)
    return results
