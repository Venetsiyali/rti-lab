@echo off
chcp 65001 >nul
echo edge-tts ornatilmoqda...
pip install edge-tts
for %%i in (1 2 3 4 5 6 7 8 9) do (
  echo a%%i.mp3 tayyorlanmoqda...
  edge-tts --voice uz-UZ-SardorNeural --rate=-5%% --file a%%i_matn.txt --write-media a%%i.mp3
)
echo Tayyor! 9 ta mp3 fayl shu papkada.
pause
