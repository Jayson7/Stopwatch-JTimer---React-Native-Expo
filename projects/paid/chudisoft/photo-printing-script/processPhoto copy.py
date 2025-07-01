import cv2
import os
import time
from PIL import Image
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
import subprocess
import sys

def capture_photo(save_folder):
    cap = cv2.VideoCapture(0)
    if not cap.isOpened():
        print("Cannot open camera")
        return
    ret, frame = cap.read()
    if not ret:
        print("Can't receive frame (stream end?). Exiting ...")
        return
    timestamp = time.strftime("%Y%m%d-%H%M%S")
    filename = os.path.join(save_folder, f"photo_{timestamp}.jpg")
    cv2.imwrite(filename, frame)
    print(f"Photo saved to {filename}")
    cap.release()
    cv2.destroyAllWindows()
    return filename

def create_printable_pdf(image_path, output_path, position, orientation):
    img = Image.open(image_path)
    c = canvas.Canvas(output_path, pagesize=A4)
    if orientation == 'portrait':
        a4_width, a4_height = A4
    else:
        a4_height, a4_width = A4
    x, y = position
    c.drawImage(image_path, x, y, width=img.size[0], height=img.size[1])
    c.showPage()
    c.save()
    print(f"Printable PDF saved to {output_path}")

def print_pdf(pdf_path):
    subprocess.run(["lp", pdf_path])

if __name__ == "__main__":
    # Read parameters from command-line arguments
    save_folder = sys.argv[1]
    x = int(sys.argv[2])
    y = int(sys.argv[3])
    position = (x, y)
    orientation = sys.argv[4]
    output_path = sys.argv[5]

    # Workflow
    photo_path = capture_photo(save_folder)
    create_printable_pdf(photo_path, output_path, position, orientation)
    print_pdf(output_path)
