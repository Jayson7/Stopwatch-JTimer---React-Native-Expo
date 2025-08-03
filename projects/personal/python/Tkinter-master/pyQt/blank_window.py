from PyQt6.QtWidgets import QApplication, QWidget

import sys 


# First, we import the PyQt classes that we need for the application. Here we're importing QApplication, the application handler and QWidget, a basic empty GUI widget, both from the QtWidgets module.
app = QApplication(sys.argv)


window = QWidget()

window.show()

app.exec()

