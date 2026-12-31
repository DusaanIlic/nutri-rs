from pydantic import BaseModel, Field

class Food(BaseModel):
    id: int = Field(gt=0)
    name: str = Field(min_length=1)
    calories: float = Field(ge=0)
    protein: float = Field(ge=0)
    carbs: float = Field(ge=0)
    fat: float = Field(ge=0)