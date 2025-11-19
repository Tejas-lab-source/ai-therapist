import serial

ser = serial.Serial("COM4", 115200, timeout=1)  # change COM if needed
print("Reading... press Ctrl+C to stop")

while True:
    try:
        line = ser.readline()
        if line:
            print(line)
    except KeyboardInterrupt:
        break
