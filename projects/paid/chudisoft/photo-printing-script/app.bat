@echo off
rem Set the parameters
set save_folder=C:\path\to\save\folder
set x_position=100
set y_position=150
set orientation=portrait
set output_pdf=C:\path\to\output.pdf

rem Run the process_photo.py script
python process_photo.py %save_folder% %x_position% %y_position% %orientation% %output_pdf%

rem Run the print_photo.py script
python print_photo.py %save_folder% %x_position% %y_position% %output_pdf%

pause
