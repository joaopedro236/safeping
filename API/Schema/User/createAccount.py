from pydantic import BaseModel, EmailStr


class createAccountSchema(BaseModel):
    name: str
    password:str
    email: EmailStr
    recaptcha_token:str