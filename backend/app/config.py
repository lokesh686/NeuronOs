from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = "postgresql+psycopg://neuron:neuron@localhost:5432/neuronos"
    redis_url: str = "redis://localhost:6379/0"
    jwt_secret: str = "change-me-in-production-use-long-random-string"
    jwt_algorithm: str = "HS256"
    jwt_expire_minutes: int = 60 * 24 * 7
    openai_api_key: str | None = None
    cors_origins: str = "http://localhost:3000"


settings = Settings()
