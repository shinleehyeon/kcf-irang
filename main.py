import sys
sys.path.append("./app/")
from fastapi import FastAPI
from routers import *

app = FastAPI(
    title="maum-irang",
    version="1.0.0"
)

# app.include_router(cognition_router)
app.include_router(reaction_router)
# app.include_router(expression_routers)

@app.get("/")
async def root():
    return {"message": "Welcome to  MaumIrang-AI API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
