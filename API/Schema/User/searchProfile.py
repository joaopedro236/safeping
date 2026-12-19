from pydantic import BaseModel
class SearchPayload(BaseModel):
    message: str = ""