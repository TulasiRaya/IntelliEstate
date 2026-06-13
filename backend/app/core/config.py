from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    app_name: str = "IntelliEstate"
    debug: bool = True
    database_url: str = "mysql+pymysql://root:password@localhost/intelliestate"
    secret_key: str = "intelliestate_secret"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 1440
    frontend_url: str = "http://localhost:5173"

    class Config:
        env_file = ".env"


@lru_cache()
def get_settings():
    return Settings()


settings = get_settings()
