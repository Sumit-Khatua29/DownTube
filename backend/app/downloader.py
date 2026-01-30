import os
import threading
import yt_dlp

DOWNLOAD_DIR = os.path.join(os.path.expanduser("~"), "Downloads")

FFMPEG_PATH = r"C:\Users\sumit\Downloads\ffmpeg-2025-12-18-git-78c75d546a-essentials_build\ffmpeg-2025-12-18-git-78c75d546a-essentials_build\bin"

download_progress = {
    "status": "idle",
    "percent": 0
}

_download_thread = None
_stop_flag = False


def progress_hook(d):
    if d["status"] == "downloading":
        total = d.get("total_bytes") or d.get("total_bytes_estimate")
        downloaded = d.get("downloaded_bytes")
        if total and downloaded:
            download_progress["percent"] = int(downloaded / total * 100)
            download_progress["status"] = "downloading"

    elif d["status"] == "finished":
        download_progress["status"] = "merging"


def _download(url):
    global _stop_flag

    ydl_opts = {
       "format": "bv*[ext=mp4]+ba*[ext=m4a]/b[ext=mp4]",
        "merge_output_format": "mp4",
        "outtmpl": os.path.join(DOWNLOAD_DIR, "%(title)s.%(ext)s"),
        "ffmpeg_location": FFMPEG_PATH,
        "progress_hooks": [progress_hook],
        "continuedl": True,
        "nopart": False,
    }

    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            ydl.extract_info(url, download=True)
        download_progress["status"] = "completed"
        download_progress["percent"] = 100
    except Exception:
        if _stop_flag:
            download_progress["status"] = "paused"
        else:
            download_progress["status"] = "error"


def start_download(url: str):
    global _download_thread, _stop_flag

    if _download_thread and _download_thread.is_alive():
        return  # already downloading

    _stop_flag = False
    download_progress["status"] = "starting"
    download_progress["percent"] = 0

    _download_thread = threading.Thread(target=_download, args=(url,))
    _download_thread.start()


def pause_download():
    global _stop_flag
    _stop_flag = True
