from fastapi import APIRouter
from .schemas import DownloadRequest
from .downloader import start_download, pause_download, download_progress

router = APIRouter()

@router.post("/download")
def download(req: DownloadRequest):
    start_download(req.url)
    return {"status": "started"}

@router.post("/pause")
def pause():
    pause_download()
    return {"status": "paused"}

@router.get("/progress")
def progress():
    return download_progress
